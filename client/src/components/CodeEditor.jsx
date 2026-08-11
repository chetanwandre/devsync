import Editor from '@monaco-editor/react';

function CodeEditor({ code, language, onChange, onLineClick, readOnly = false }) {
  const handleMount = (editor) => {
    editor.onMouseDown((e) => {
      if (e.target.type === 2 && onLineClick) {
        const line = e.target.position.lineNumber;
        onLineClick(line);
      }
    });
  };

  return (
    <div className="editor-container">
      <Editor
        height="100%"
        language={language}
        value={code}
        onChange={readOnly ? undefined : onChange}
        onMount={handleMount}
        theme="vs-dark"
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          padding: { top: 12 },
          renderLineHighlight: 'all',
          cursorBlinking: 'smooth',
          smoothScrolling: true,
          wordWrap: 'on',
          automaticLayout: true,
        }}
      />
    </div>
  );
}

export default CodeEditor;
