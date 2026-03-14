"use client";

export default function GoogleCloudLogo({ className = "h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 381 62"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Google Cloud text logo approximation */}
      <g fill="none" fillRule="evenodd">
        {/* Cloud icon */}
        <g transform="translate(0, 5)">
          <path
            d="M39.6 20.2l3.6-6.2.2-.4c-3.4-2.8-7.7-4.6-12.4-4.6C22.2 9 14.8 14.7 12.6 22.4c1-.4 2.1-.4 3.2-.2l12.4-2s.6-1 1-1.4c2.8-3.2 7.6-3.8 11.2-1.2l-.8 2.6z"
            fill="#EA4335"
          />
          <path
            d="M52.2 22.4c-1.4-5-4.8-9.2-9.2-11.8l-3.4 3.4-.2.4-.2.4c2.2 1.2 4 3.2 5 5.6l.6 2 .2.6 12.6.2c0-.2-.2-1-.4-1.2v.4z"
            fill="#4285F4"
          />
          <path
            d="M31 40.6c3 0 5.8-1 8-2.8l.2-.2-3.6-3.6c-1.2 1-2.8 1.6-4.6 1.6-3.6 0-6.6-2.4-7.8-5.6l-.4-.2-12.6 2-.2.4c3.2 5.4 9 9.2 15.6 9.4h5.4z"
            fill="#34A853"
          />
          <path
            d="M23.2 30c-.4-1-.6-2.2-.6-3.4s.2-2.4.6-3.4l-.2-.2-12.4 2-.4.2c-1.2 2.4-1.8 5-1.8 7.8 0 2.8.6 5.4 1.8 7.8l13-5.2-.2-.2.2-3.4z"
            fill="#FBBC04"
          />
        </g>
        {/* Text: Google Cloud */}
        <text
          x="70"
          y="42"
          fontFamily="Google Sans, Roboto, sans-serif"
          fontSize="30"
          fontWeight="400"
          fill="#5F6368"
        >
          <tspan fill="#4285F4">G</tspan>
          <tspan fill="#EA4335">o</tspan>
          <tspan fill="#FBBC04">o</tspan>
          <tspan fill="#4285F4">g</tspan>
          <tspan fill="#34A853">l</tspan>
          <tspan fill="#EA4335">e</tspan>
          <tspan fill="#5F6368"> Cloud</tspan>
        </text>
      </g>
    </svg>
  );
}
