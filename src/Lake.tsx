export function Lake() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 1100 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#9486e9" />
          <stop offset=".48" stopColor="#fdaab2" />
          <stop offset=".7" stopColor="#ffd59c" />
          <stop offset="1" stopColor="#8782db" />
        </linearGradient>
        <linearGradient id="shade">
          <stop stopColor="#342759" />
          <stop offset=".65" stopColor="#372464" stopOpacity="0" />
        </linearGradient>
        <path
          id="tree"
          d="M0 0l-8 24 4-2-10 21 7-3-12 24 10-4-15 27 21-5v12h6V82l21 5-15-27 10 4L7 40l7 3L4 22l4 2Z"
        />
      </defs>
      <path fill="url(#sky)" d="M0 0H1100V300H0z" />
      <circle cx="771" cy="143" r="54" fill="#fff2c1" />
      {[72, 100, 128].map((r) => (
        <circle key={r} cx="771" cy="143" r={r} fill="#fff4d9" opacity=".09" />
      ))}
      <path
        fill="#ffdad0"
        opacity=".7"
        d="M490 91l120-7 36 3 48 4zm344-13 70-6 65 6zM620 132l80-3 55 3z"
      />
      <path
        fill="#ba80ae"
        d="M0 30L405 82 511 130 557 119 626 161 668 151 738 178 819 156 850 163 946 99 1100 130V195H0Z"
      />
      <path
        fill="#8170b5"
        d="M0 50L360 83 468 147 504 138 595 180 676 173 736 198H0ZM785 198L890 158 924 161 1034 84 1100 69V198Z"
      />
      {Array.from({ length: 34 }, (_, i) => (
        <ellipse
          key={i}
          cx={772 + Math.sin(i * 8) * 25}
          cy={201 + i * 3}
          rx={5 + ((i * 13) % 50)}
          ry="1"
          fill="#fff2c8"
          opacity={0.85 - i * 0.023}
        />
      ))}
      <path
        fill="#524c99"
        d="M0 62Q390 80 601 209L667 222H0ZM1100 103L963 166 912 197 838 209H1100Z"
      />
      <path
        fill="#292956"
        d="M0 120L450 187 560 247 723 300H0ZM1100 146L1000 219 875 253 808 300H1100Z"
      />
      {Array.from({ length: 75 }, (_, i) => {
        const x = i * 15,
          s = 0.25 + ((i * 37) % 19) / 30 + Math.abs(x - 760) / 440;
        return x < 562 || x > 910 ? (
          <use
            key={i}
            href="#tree"
            fill="#292956"
            transform={
              "translate(" +
              x +
              " " +
              (288 - Math.abs(x - 760) * 0.27 - s * 79) +
              ") scale(" +
              s +
              ")"
            }
          />
        ) : null;
      })}
      <path fill="#493567" d="M890 253v-43l32-31 65 10 12 50Z" />
      <path fill="#241f4c" d="M877 217l43-49 64 9 26 42-58-2-32-38-34 39Z" />
      <path
        fill="#ffd581"
        d="M907 218h11v18h-11zm14 0h11v18h-11zm38 4h16v12h-16z"
      />
      <path fill="#201e46" d="M780 300Q955 215 1100 219V300Z" />
      {[1012, 1054, 1090, 860].map((x, i) => (
        <use
          key={x}
          href="#tree"
          fill="#201e46"
          transform={
            "translate(" +
            x +
            " " +
            [92, 28, 60, 206][i] +
            ") scale(" +
            [1.9, 2.6, 2.5, 0.8][i] +
            ")"
          }
        />
      ))}
      <path fill="url(#shade)" d="M0 0H1100V300H0Z" />
      {Array.from({ length: 33 }, (_, i) => (
        <circle
          key={i}
          cx={i * 33}
          cy={8 + ((i * 71) % 108)}
          r={(i % 3) * 0.6 + 0.5}
          fill="white"
          opacity=".72"
        />
      ))}
    </svg>
  );
}
