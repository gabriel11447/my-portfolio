import type { ReactNode } from "react";
import styles from "./Likes.module.scss";

interface Like {
  name: string;
  note?: string;
  tone: "forest" | "sand" | "navy" | "blue" | "sky" | "spring" | "blush";
  art: ReactNode;
}

const likes: Like[] = [
  { name: "Zelda", note: "My favorite from Nintendo", tone: "forest", art: <Sword /> },
  { name: "Muay Thai", tone: "sand", art: <Glove /> },
  { name: "The gym", tone: "navy", art: <Barbell /> },
  { name: "Games in general", tone: "blue", art: <Controller /> },
  { name: "Dogs", tone: "sky", art: <Dog /> },
  { name: "Capybaras", tone: "spring", art: <Capybara /> },
  {
    name: "My girlfriend",
    note: "Next stop: building a family together",
    tone: "blush",
    art: <Home />,
  },
];

export default function Likes() {
  return (
    <div className={styles.likes}>
      <h3>Also on my map</h3>
      <ul>
        {likes.map(({ name, note, tone, art }) => (
          <li key={name} data-tone={tone}>
            {art}
            <p>
              <strong>{name}</strong>
              {note && <span>{note}</span>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Art({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <svg viewBox={wide ? "0 0 420 160" : "0 0 200 160"} aria-hidden="true">
      {children}
    </svg>
  );
}

/** A sword waiting in its stone, in a forest clearing. */
function Sword() {
  return (
    <Art>
      <path d="M-40 0H70L30 160H-40Z" fill="#1c5c41" />
      <path d="M240 0H140L176 160H240Z" fill="#1c5c41" />
      <path d="M86 0H128L168 160H44Z" fill="#8fd9a0" opacity=".35" />
      <ellipse cx="100" cy="160" rx="190" ry="34" fill="#4fae6a" />
      <g className={styles.lift}>
        <path d="M93 62H100V136H93Z" fill="#f4f8ff" />
        <path d="M100 62H107V136H100Z" fill="#b7c6e6" />
        <path d="M70 52Q100 66 130 52L126 64Q100 74 74 64Z" fill="#3b4fd0" />
        <rect x="95" y="24" width="10" height="34" rx="3" fill="#2b3aa6" />
        <circle cx="100" cy="21" r="8" fill="#ffc94d" />
      </g>
      <path d="M58 150L70 122L92 114H112L132 124L142 150Z" fill="#a9b4c9" />
      <path d="M112 114L132 124L142 150H108Z" fill="#7f8ca8" />
    </Art>
  );
}

function Glove() {
  return (
    <Art>
      <g className={styles.punch}>
        <path
          d="M52 78C48 42 76 22 112 24C150 26 170 48 168 80C167 104 152 118 128 118H74C60 118 54 100 52 78Z"
          fill="#e51c44"
        />
        <path
          d="M168 80C167 104 152 118 128 118H74C66 118 60 112 57 102C96 110 140 104 168 72Z"
          fill="#b01234"
        />
        <path d="M58 74C44 66 34 80 42 94C50 108 74 110 88 98C96 90 90 78 78 80Z" fill="#ff5a78" />
        <path d="M78 116H132L136 146H74Z" fill="#ffffff" />
        <path d="M108 116H132L136 146H110Z" fill="#d5def0" />
        <path d="M76 128H134" stroke="#0e1647" strokeWidth="7" />
        <path
          d="M92 40C104 34 122 34 134 40"
          stroke="#ff9db0"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </Art>
  );
}

function Barbell() {
  return (
    <Art>
      <ellipse cx="100" cy="146" rx="84" ry="8" fill="#070b2a" />
      <g className={styles.press}>
        <rect x="6" y="85" width="188" height="9" rx="4.5" fill="#dde3f0" />
        <rect x="6" y="90" width="188" height="4" rx="2" fill="#9aa8cf" />
        <rect x="28" y="38" width="20" height="103" rx="8" fill="#e51c44" />
        <rect x="41" y="38" width="7" height="103" rx="3.500" fill="#b01234" />
        <rect x="51" y="54" width="14" height="71" rx="6" fill="#4f67ee" />
        <rect x="152" y="38" width="20" height="103" rx="8" fill="#e51c44" />
        <rect x="165" y="38" width="7" height="103" rx="3.500" fill="#b01234" />
        <rect x="135" y="54" width="14" height="71" rx="6" fill="#4f67ee" />
      </g>
    </Art>
  );
}

function Controller() {
  return (
    <Art>
      <g className={styles.tilt}>
        <path
          d="M58 48H142C166 48 176 66 182 100C187 128 176 140 162 138C148 136 142 116 128 114H72C58 116 52 136 38 138C24 140 13 128 18 100C24 66 34 48 58 48Z"
          fill="#ffffff"
        />
        <path
          d="M182 100C187 128 176 140 162 138C148 136 142 116 128 114H72C58 116 52 136 38 138C28 139 20 134 17 122C40 128 48 100 74 100H126C152 100 160 126 182 100Z"
          fill="#c6d0ff"
        />
        <path d="M54 66H66V76H76V88H66V98H54V88H44V76H54Z" fill="#0e1647" />
        <circle cx="140" cy="70" r="7" fill="#32bd50" />
        <circle cx="154" cy="83" r="7" fill="#e51c44" />
        <circle cx="126" cy="83" r="7" fill="#2b44d8" />
        <circle cx="140" cy="96" r="7" fill="#ffc94d" />
        <rect x="88" y="68" width="24" height="7" rx="3.500" fill="#9aa8cf" />
      </g>
    </Art>
  );
}

function Dog() {
  return (
    <Art>
      <path d="M44 170C44 132 70 118 100 118S156 132 156 170Z" fill="#e8a254" />
      <path d="M78 170C78 142 88 130 100 130S122 142 122 170Z" fill="#fff4e2" />
      <path d="M72 122Q100 138 128 122L130 131Q100 148 70 131Z" fill="#e51c44" />
      <circle cx="100" cy="143" r="7" fill="#ffc94d" />
      <g className={styles.nod}>
        <path d="M56 40C34 38 26 66 32 92C36 106 52 104 58 86Z" fill="#a9652b" />
        <path d="M144 40C166 38 174 66 168 92C164 106 148 104 142 86Z" fill="#a9652b" />
        <path
          d="M100 22C134 22 150 46 150 76C150 108 128 126 100 126S50 108 50 76C50 46 66 22 100 22Z"
          fill="#e8a254"
        />
        <path
          d="M100 22C108 22 110 48 112 64C132 74 134 126 100 126S68 74 88 64C90 48 92 22 100 22Z"
          fill="#fff4e2"
        />
        <circle cx="76" cy="70" r="7" fill="#0e1647" />
        <circle cx="124" cy="70" r="7" fill="#0e1647" />
        <circle cx="78.500" cy="67.500" r="2.400" fill="#fff" />
        <circle cx="126.500" cy="67.500" r="2.400" fill="#fff" />
        <path d="M91 100Q100 122 109 100Z" fill="#ff7f98" />
        <path
          d="M80 94Q90 106 100 96Q110 106 120 94"
          stroke="#0e1647"
          strokeWidth="3.500"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M89 82H111Q110 95 100 95T89 82Z" fill="#0e1647" />
      </g>
    </Art>
  );
}

/** Soaking in a hot spring with a yuzu on its head, as they do. */
function Capybara() {
  return (
    <Art>
      <path d="M18 142C10 92 44 62 92 62C116 62 132 70 142 84V142Z" fill="#a56f43" />
      <path d="M18 142C14 116 22 96 34 84C36 112 80 122 142 112V142Z" fill="#875634" />
      <path d="M100 68C98 52 104 42 113 42C122 42 126 50 124 60Z" fill="#74482a" />
      <path
        d="M100 88C98 62 116 50 138 50C152 50 162 54 170 60C182 64 187 74 186 88C185 104 176 110 162 110C140 116 104 118 100 88Z"
        fill="#b98050"
      />
      <path
        d="M170 60C182 64 187 74 186 88C185 104 176 110 162 110C158 94 160 72 170 60Z"
        fill="#8d5b38"
      />
      <path
        d="M136 73Q143 78 150 73"
        stroke="#2c1a10"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="179" cy="74" rx="3" ry="4.500" fill="#2c1a10" />
      <path
        d="M164 96Q172 101 181 96"
        stroke="#2c1a10"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g className={styles.bob}>
        <circle cx="137" cy="38" r="13" fill="#ffb02e" />
        <path
          d="M150 38A13 13 0 0 1 128 47A15 15 0 0 0 146 29A13 13 0 0 1 150 38Z"
          fill="#e88f12"
        />
        <path d="M137 26Q142 16 152 19Q148 28 137 26Z" fill="#2f9450" />
      </g>
      <path
        d="M-60 122Q-35 114 -10 122T40 122T90 122T140 122T190 122T240 122V170H-60Z"
        fill="#66bcdb"
      />
      <path
        d="M-60 138Q-35 131 -10 138T40 138T90 138T140 138T190 138T240 138V170H-60Z"
        fill="#8fd4ec"
      />
    </Art>
  );
}

/** Two pins and a dotted route to a house. */
function Home() {
  return (
    <Art wide>
      <path d="M-90 124Q60 106 210 126T510 116V170H-90Z" fill="#f59db0" />
      <path
        d="M116 136C170 156 208 110 254 126S300 138 318 134"
        stroke="#fff"
        strokeWidth="6"
        strokeDasharray="1 14"
        strokeLinecap="round"
        fill="none"
      />
      <g className={styles.lean}>
        <path
          d="M74 136C70 120 46 104 46 76A28 28 0 1 1 102 76C102 104 78 120 74 136Z"
          fill="#2b44d8"
        />
        <circle cx="74" cy="76" r="12" fill="#fff" />
      </g>
      <g className={styles.leanBack}>
        <path
          d="M116 136C112 120 90 106 90 80A26 26 0 1 1 142 80C142 106 120 120 116 136Z"
          fill="#e51c44"
        />
        <circle cx="116" cy="80" r="11" fill="#fff" />
      </g>
      <path
        d="M96 34C90 25 78 28 80 38C81 45 90 50 96 55C102 50 111 45 112 38C114 28 102 25 96 34Z"
        fill="#e51c44"
      />
      <path d="M314 78H378V138H314Z" fill="#fff" />
      <path d="M356 78H378V138H356Z" fill="#d5def0" />
      <path d="M302 82L346 44L390 82Z" fill="#0e1647" />
      <rect x="326" y="104" width="18" height="34" rx="2" fill="#e51c44" />
      <rect x="360" y="96" width="12" height="14" fill="#ffc94d" />
      <circle cx="292" cy="112" r="18" fill="#45a35d" />
      <circle cx="286" cy="106" r="10" fill="#63bd74" />
      <rect x="289" y="124" width="6" height="16" fill="#74482a" />
    </Art>
  );
}
