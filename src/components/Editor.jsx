import React, { useState, useEffect } from 'react';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import useTextToSpeech from '../hooks/useTextToSpeech';
import { parseCommand } from '../utils/commandParser';

const Editor = () => {
    const [code, setCode] = useState('');
    const { isListening, transcript, startListening, stopListening, setTranscript } = useSpeechRecognition();
    const { speak } = useTextToSpeech();

    useEffect(() => {
        const handleKeyDown = (event) => {
            // Space key to toggle listening
            if (event.code === 'Space') {
                event.preventDefault(); // Prevent scrolling or typing space
                if (isListening) {
                    stopListening();
                    speak('Dinleme durduruldu');
                } else {
                    startListening();
                    speak('Dinliyorum');
                }
            }
            // Ctrl key to read code
            if (event.key === 'Control') {
                event.preventDefault();
                speak(code);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isListening, code, startListening, stopListening, speak]);

    useEffect(() => {
        if (transcript) {
            const { newCode, feedback } = parseCommand(transcript, code);
            setCode(newCode);
            if (feedback) {
                // Optional: speak back what was typed or action taken
                // speak(feedback); 
            }
            setTranscript(''); // Clear transcript after processing
        }
    }, [transcript, code, setTranscript, speak]);

    const handleStart = () => {
        startListening();
        speak('Dinliyorum');
    };

    const handleStop = () => {
        stopListening();
        speak('Dinleme durduruldu');
    };

    return (
        <div className="editor-container" aria-label="Kod Editörü">
            <p className="instructions" aria-live="polite">
                Başlatmak ve durdurmak için <strong>Space</strong>, yazdığın kodu dinlemek için <strong>Ctrl</strong> tuşuna bas.
            </p>
            <div className="controls">
                <button onClick={handleStart} disabled={isListening} aria-label="Dinlemeyi Başlat">
                    Başlat
                </button>
                <button onClick={handleStop} disabled={!isListening} aria-label="Dinlemeyi Durdur">
                    Durdur
                </button>
                <button onClick={() => speak(code)} aria-label="Kodu Oku">
                    Kodu Oku
                </button>
            </div>
            <div className="status" aria-live="polite">
                {isListening ? 'Dinleniyor...' : 'Durduruldu'}
            </div>
            <textarea
                className="code-area"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                aria-label="Kod Alanı"
                spellCheck="false"
            />
        </div>
    );
};

export default Editor;
