export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-bg px-6">
      <div className="bg-white  rounded-3xl p-10 max-w-xl text-center border border-tertiary-bg">
        
        <h1 className="text-8xl font-extrabold text-[var(--color-primary-text)]">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-[var(--color-primary-text)]">
          Page Not Found
        </h2>

        <p className="mt-4 text-[var(--color-secondary-text)]">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-8">
          <a
            href="/"
            className="inline-block bg-[var(--color-tertiary-bg)] hover:opacity-90 transition-all duration-300 text-white px-6 py-3 rounded-xl font-semibold shadow-md"
          >
            Go Back Home
          </a>
        </div>
      </div>
    </div>
  );
}