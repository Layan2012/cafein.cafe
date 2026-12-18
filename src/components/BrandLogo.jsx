export default function BrandLogo({ className = '' }) {
  return (
    <span className={`brand-wordmark ${className}`.trim()} aria-label="Cafein">
      <span aria-hidden="true">
        Cafe
        <span className="brand-i-wrap">
          ı
          <svg
            className="brand-bean-dot"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Left half of roasted coffee bean */}
            <path
              d="M11.6 2.3C7.2 2.5 3.7 6.7 3.8 12.1C3.9 17.2 7.1 21.3 11.2 21.7C9.6 18.6 9.8 15.1 11.5 12C13.2 8.9 13.4 5.4 11.6 2.3Z"
              fill="currentColor"
            />
            {/* Right half of roasted coffee bean */}
            <path
              d="M13.3 2.4C14.7 5.5 14.5 9.1 12.7 12.3C11 15.4 10.8 18.8 12.5 21.7C16.8 21.4 20.2 17.2 20.1 11.9C20 6.8 17 2.8 13.3 2.4Z"
              fill="currentColor"
            />
          </svg>
        </span>
        n
      </span>
    </span>
  );
}
