import { useState, useEffect, useRef } from 'react';
import { interviewQuestions, addCandidate } from '../services/mockData';
import { analyzeConversation } from '../services/aiService';
import { useSpeechRecorder } from '../hooks/useSpeechRecorder';

const DONE_MESSAGE = 'Thank you for answering. If you are suitable, we will contact you.';

export default function ChatInterview({ onConversationEnd, candidateInfo }) {
  const [messages, setMessages]         = useState([]);
  const [answers, setAnswers]           = useState([]);
  const [input, setInput]               = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [done, setDone]                 = useState(false);
  const [aiResult, setAiResult]         = useState(null);
  const bottomRef = useRef(null);

  const { isRecording, transcript, interim, supported, error: recError, start, stop, reset } = useSpeechRecorder('he-IL');

  // First question on mount
  useEffect(() => {
    pushBot(interviewQuestions[0].text);
  }, []);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, interim]);

  // Mirror live transcript into the input field while recording
  useEffect(() => {
    if (isRecording) setInput(transcript + (interim ? ' ' + interim : ''));
  }, [transcript, interim, isRecording]);

  function pushBot(text) {
    setMessages((prev) => [...prev, { from: 'bot', text }]);
  }

  function submitAnswer(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newAnswers = [...answers, { questionId: interviewQuestions[currentIndex].id, answer: trimmed }];
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setAnswers(newAnswers);
    setInput('');
    reset();

    const nextIndex = currentIndex + 1;
    if (nextIndex < interviewQuestions.length) {
      setCurrentIndex(nextIndex);
      setTimeout(() => pushBot(interviewQuestions[nextIndex].text), 400);
    } else {
      setDone(true);
      setTimeout(async () => {
        pushBot(DONE_MESSAGE);

        const conversationData = {
          candidateId: Date.now().toString(),
          answers: newAnswers.map((a) => ({
            question: interviewQuestions.find((q) => q.id === a.questionId)?.text,
            answer: a.answer,
          })),
        };

        const result = await analyzeConversation(conversationData);
        setAiResult(result);
        console.log('AI Analysis Result:', result);

        addCandidate({
          id: conversationData.candidateId,
          fullName: candidateInfo?.fullName || 'New Candidate',
          phone: candidateInfo?.phone || '+972-00-000-0000',
          email: candidateInfo?.email || 'candidate@temp.com',
          score: result.score,
          priority: result.priority,
          aiSummary: result.summary,
          strengths: result.strengths,
          weaknesses: result.weaknesses,
          parameters: [],
          qa: conversationData.answers.map((a) => ({ question: a.question, answer: a.answer })),
          date: new Date().toISOString().slice(0, 10),
        });

        onConversationEnd?.({ ...conversationData, aiResult: result });
      }, 400);
    }
  }

  function handleRecordClick() {
    if (isRecording) {
      stop((finalTranscript) => {
        setInput(finalTranscript); // populate field for editing, don't auto-submit
      });
    } else {
      setInput('');
      start();
    }
  }

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || done) return;
    submitAnswer(trimmed);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const isInputDisabled = done || isRecording;

  return (
    <div style={styles.wrapper}>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerAvatar}>AI</div>
        <div>
          <div style={styles.headerName}>ScreenAI Interviewer</div>
          <div style={styles.headerSub}>
            {done
              ? 'Interview complete'
              : `Question ${Math.min(currentIndex + 1, interviewQuestions.length)} of ${interviewQuestions.length}`}
          </div>
        </div>
        {isRecording && (
          <div style={styles.recIndicator}>
            <span style={styles.recDot} />
            מקליט…
          </div>
        )}
      </div>

      {/* Feed */}
      <div style={styles.feed}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
            {msg.from === 'bot' && <div style={styles.botAvatar}>AI</div>}
            <div style={msg.from === 'bot' ? styles.botBubble : styles.userBubble}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Warnings */}
      {!supported && (
        <div style={styles.warning}>
          ⚠️ Speech recognition is not supported in this browser. Use Chrome or Edge.
        </div>
      )}
      {recError && (
        <div style={styles.warning}>{recError}</div>
      )}

      {/* Input row */}
      <div style={styles.inputRow}>
        {supported && (
          <button
            onClick={handleRecordClick}
            disabled={done}
            style={{
              ...styles.recBtn,
              background: isRecording
                ? 'linear-gradient(135deg, #ea580c, #c2410c)'
                : 'linear-gradient(135deg, #dc2626, #b91c1c)',
            }}
          >
            {isRecording ? '⏹ עצור' : '🎙 הקלט'}
          </button>
        )}

        <div style={styles.divider} />

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={done ? 'Interview completed.' : isRecording ? 'מאזין…' : 'Or type your answer…'}
          disabled={isInputDisabled}
          rows={2}
          style={{
            ...styles.textarea,
            border: isRecording ? '1.5px solid #dc2626' : '1.5px solid #ddd6fe',
            color: isRecording ? '#b91c1c' : '#1f1535',
          }}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isInputDisabled}
          style={styles.sendBtn}
        >
          שלח
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    height: '540px',
    background: '#fff',
    borderRadius: '16px',
    border: '1px solid #ede9fe',
    overflow: 'hidden',
    boxShadow: '0 2px 16px rgba(124,58,237,0.09)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.9rem 1.25rem',
    borderBottom: '1px solid #f3f0ff',
    borderTop: '3px solid transparent',
    backgroundImage: 'linear-gradient(to right, #faf5ff, #fefce8), linear-gradient(90deg, #7c3aed, #d4a017)',
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
  },
  headerAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    color: '#fff',
    fontSize: '0.72rem',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 0 2px #d4a017',
    flexShrink: 0,
  },
  headerName: { fontWeight: 700, fontSize: '0.9rem', color: '#1f1535' },
  headerSub:  { fontSize: '0.75rem', color: '#7c6f8e' },
  recIndicator: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#dc2626',
  },
  recDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#dc2626',
    display: 'inline-block',
    animation: 'pulse 1s infinite',
  },
  feed: {
    flex: 1,
    overflowY: 'auto',
    padding: '1.25rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  botAvatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    color: '#fff',
    fontSize: '0.6rem',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    alignSelf: 'flex-end',
    marginRight: '0.5rem',
    marginBottom: '2px',
  },
  botBubble: {
    maxWidth: '72%',
    background: '#f5f3ff',
    border: '1px solid #ede9fe',
    color: '#1f1535',
    padding: '0.7rem 1rem',
    borderRadius: '0 14px 14px 14px',
    fontSize: '0.875rem',
    lineHeight: 1.55,
  },
  userBubble: {
    maxWidth: '72%',
    background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
    color: '#fff',
    padding: '0.7rem 1rem',
    borderRadius: '14px 14px 0 14px',
    fontSize: '0.875rem',
    lineHeight: 1.55,
  },
  warning: {
    background: '#fef9c3',
    color: '#92400e',
    padding: '0.5rem 1rem',
    fontSize: '0.8rem',
    textAlign: 'center',
  },
  inputRow: {
    display: 'flex',
    gap: '0.6rem',
    padding: '0.85rem 1rem',
    borderTop: '1px solid #f3f0ff',
    background: '#faf8ff',
    alignItems: 'flex-end',
  },
  recBtn: {
    padding: '0.6rem 1rem',
    borderRadius: '10px',
    border: 'none',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.82rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    boxShadow: '0 2px 8px rgba(220,38,38,0.25)',
    flexShrink: 0,
  },
  divider: {
    width: '1px',
    height: '36px',
    background: '#e9e4f7',
    alignSelf: 'center',
    flexShrink: 0,
  },
  textarea: {
    flex: 1,
    padding: '0.6rem 0.85rem',
    borderRadius: '10px',
    fontSize: '0.875rem',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit',
    background: '#fff',
    lineHeight: 1.5,
    transition: 'border 0.15s',
  },
  sendBtn: {
    padding: '0.6rem 1.2rem',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.875rem',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(124,58,237,0.25)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
};
