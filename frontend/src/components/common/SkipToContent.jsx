
function SkipToContent() {
  const handleSkip = (event) => {
    event.preventDefault();

    const content = document.getElementById("main-content");

    if (content) {
      content.focus({ preventScroll: true });

      content.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    }
  };

  return (
    <a
      href="#main-content"
      onClick={handleSkip}
      className="fixed top-3 left-3 z-100 -translate-y-32 focus:translate-y-0 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold shadow-lg transition-transform"
    >
      Skip to main content
    </a>
  );
}

export default SkipToContent;
