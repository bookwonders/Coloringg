"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ─── Colour Palette ───────────────────────────────────────────────────────────
const PALETTE = [
  "#FF4D4D", "#FF7043", "#FFCA28", "#66BB6A", "#29B6F6", "#AB47BC", "#EC407A", "#26A69A",
  "#EF9A9A", "#FFCC80", "#FFF176", "#A5D6A7", "#90CAF9", "#CE93D8", "#F48FB1", "#80DEEA",
  "#B71C1C", "#E65100", "#F57F17", "#1B5E20", "#0D47A1", "#4A148C", "#880E4F", "#004D40",
  "#3E2723", "#424242", "#546E7A", "#90A4AE", "#CFD8DC", "#FFFFFF",
  "#FF80AB", "#69F0AE", "#40C4FF", "#FFD740", "#E040FB", "#FF6E40",
];

// ─── SVG Pages ────────────────────────────────────────────────────────────────
const PAGES = [
  {
    id: "butterfly",
    title: "Butterfly",
    regions: 12,
    tag: "NEW",
    tagAccent: true,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <path d="M192 160 Q120 80 60 100 Q30 160 80 200 Q120 220 192 210 Z" fill="none" stroke="white" strokeWidth="4" />
        <path d="M192 210 Q110 230 80 270 Q90 320 140 300 Q180 280 195 250 Z" fill="none" stroke="white" strokeWidth="4" />
        <path d="M208 160 Q280 80 340 100 Q370 160 320 200 Q280 220 208 210 Z" fill="none" stroke="white" strokeWidth="4" />
        <path d="M208 210 Q290 230 320 270 Q310 320 260 300 Q220 280 205 250 Z" fill="none" stroke="white" strokeWidth="4" />
        <ellipse cx="200" cy="200" rx="12" ry="60" fill="none" stroke="white" strokeWidth="4" />
        <circle cx="200" cy="132" r="14" fill="none" stroke="white" strokeWidth="3" />
        <circle cx="120" cy="148" r="20" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
        <circle cx="280" cy="148" r="20" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <ellipse id="body" cx="200" cy="200" rx="12" ry="60" fill="#e8e8e8" stroke="#1A1D2E" strokeWidth="3" />
        <circle id="head" cx="200" cy="132" r="14" fill="#e8e8e8" stroke="#1A1D2E" strokeWidth="3" />
        <line x1="195" y1="120" x2="170" y2="90" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle cx="168" cy="88" r="5" fill="#e8e8e8" stroke="#1A1D2E" strokeWidth="2" />
        <line x1="205" y1="120" x2="230" y2="90" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle cx="232" cy="88" r="5" fill="#e8e8e8" stroke="#1A1D2E" strokeWidth="2" />
        <path id="wing-lu" d="M192 160 Q120 80 60 100 Q30 160 80 200 Q120 220 192 210 Z" fill="#f5f5f5" stroke="#1A1D2E" strokeWidth="3" />
        <path id="wing-ll" d="M192 210 Q110 230 80 270 Q90 320 140 300 Q180 280 195 250 Z" fill="#f5f5f5" stroke="#1A1D2E" strokeWidth="3" />
        <path id="wing-ru" d="M208 160 Q280 80 340 100 Q370 160 320 200 Q280 220 208 210 Z" fill="#f5f5f5" stroke="#1A1D2E" strokeWidth="3" />
        <path id="wing-rl" d="M208 210 Q290 230 320 270 Q310 320 260 300 Q220 280 205 250 Z" fill="#f5f5f5" stroke="#1A1D2E" strokeWidth="3" />
        <circle id="spot-lu1" cx="120" cy="145" r="20" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="spot-lu2" cx="155" cy="175" r="13" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="spot-ru1" cx="280" cy="145" r="20" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="spot-ru2" cx="245" cy="175" r="13" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="spot-ll1" cx="125" cy="265" r="14" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="spot-rl1" cx="275" cy="265" r="14" fill="#ececec" stroke="#1A1D2E" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "house",
    title: "Cozy house",
    regions: 14,
    tag: null,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <rect x="80" y="200" width="240" height="130" fill="none" stroke="white" strokeWidth="4" />
        <polygon points="60,210 200,90 340,210" fill="none" stroke="white" strokeWidth="4" />
        <rect x="165" y="270" width="70" height="60" rx="4" fill="none" stroke="white" strokeWidth="3" />
        <rect x="95" y="225" width="62" height="52" rx="3" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <rect x="243" y="225" width="62" height="52" rx="3" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <rect x="272" y="120" width="28" height="55" fill="none" stroke="white" strokeWidth="3" />
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <rect id="sky" x="0" y="0" width="400" height="400" fill="#f0f8ff" stroke="none" />
        <circle id="sun" cx="340" cy="60" r="35" fill="#fff9e6" stroke="#1A1D2E" strokeWidth="2" />
        <ellipse id="cloud1" cx="80" cy="70" rx="45" ry="25" fill="#ffffff" stroke="#1A1D2E" strokeWidth="2" />
        <ellipse id="cloud1b" cx="112" cy="60" rx="30" ry="20" fill="#ffffff" stroke="#1A1D2E" strokeWidth="2" />
        <ellipse id="cloud2" cx="205" cy="50" rx="38" ry="20" fill="#ffffff" stroke="#1A1D2E" strokeWidth="2" />
        <rect id="grass" x="0" y="320" width="400" height="80" fill="#e8f5e9" stroke="#1A1D2E" strokeWidth="2" />
        <rect id="walls" x="80" y="200" width="240" height="130" fill="#f8f8f8" stroke="#1A1D2E" strokeWidth="3" />
        <polygon id="roof" points="60,210 200,90 340,210" fill="#f5e6e6" stroke="#1A1D2E" strokeWidth="3" />
        <rect id="chimney" x="272" y="120" width="28" height="55" fill="#e8d0d0" stroke="#1A1D2E" strokeWidth="2.5" />
        <rect id="door" x="165" y="270" width="70" height="60" rx="4" fill="#f5deb3" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle id="doorknob" cx="225" cy="303" r="5" fill="#d4a843" stroke="#1A1D2E" strokeWidth="2" />
        <rect id="win-left" x="95" y="225" width="62" height="52" rx="3" fill="#b3d9ff" stroke="#1A1D2E" strokeWidth="2.5" />
        <line x1="126" y1="225" x2="126" y2="277" stroke="#1A1D2E" strokeWidth="1.5" />
        <line x1="95" y1="251" x2="157" y2="251" stroke="#1A1D2E" strokeWidth="1.5" />
        <rect id="win-right" x="243" y="225" width="62" height="52" rx="3" fill="#b3d9ff" stroke="#1A1D2E" strokeWidth="2.5" />
        <line x1="274" y1="225" x2="274" y2="277" stroke="#1A1D2E" strokeWidth="1.5" />
        <line x1="243" y1="251" x2="305" y2="251" stroke="#1A1D2E" strokeWidth="1.5" />
        <rect id="trunk-l" x="22" y="288" width="16" height="42" fill="#8d5524" stroke="#1A1D2E" strokeWidth="2" />
        <polygon id="tree-l" points="30,178 5,300 55,300" fill="#81c784" stroke="#1A1D2E" strokeWidth="2" />
        <rect id="trunk-r" x="362" y="288" width="16" height="42" fill="#8d5524" stroke="#1A1D2E" strokeWidth="2" />
        <polygon id="tree-r" points="370,178 345,300 395,300" fill="#81c784" stroke="#1A1D2E" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "fish",
    title: "Happy fish",
    regions: 10,
    tag: null,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <ellipse cx="190" cy="210" rx="110" ry="65" fill="none" stroke="white" strokeWidth="4" />
        <path d="M300 210 L360 155 L370 210 L360 265 Z" fill="none" stroke="white" strokeWidth="4" />
        <path d="M150 148 Q190 100 240 145" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <circle cx="112" cy="192" r="22" fill="none" stroke="white" strokeWidth="3" />
        <circle cx="108" cy="190" r="10" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="2" />
        <path d="M82 218 Q95 230 108 218" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <rect id="water" x="0" y="0" width="400" height="400" fill="#e0f4ff" stroke="none" />
        <circle id="bubble1" cx="320" cy="80" r="12" fill="rgba(255,255,255,0.7)" stroke="#1A1D2E" strokeWidth="1.5" />
        <circle id="bubble2" cx="342" cy="140" r="8" fill="rgba(255,255,255,0.7)" stroke="#1A1D2E" strokeWidth="1.5" />
        <circle id="bubble3" cx="312" cy="190" r="5" fill="rgba(255,255,255,0.7)" stroke="#1A1D2E" strokeWidth="1.5" />
        <ellipse id="body" cx="190" cy="210" rx="110" ry="65" fill="#7ecef4" stroke="#1A1D2E" strokeWidth="3" />
        <path id="tail" d="M300 210 L360 155 L370 210 L360 265 Z" fill="#4ab8e8" stroke="#1A1D2E" strokeWidth="3" />
        <path id="fin-top" d="M150 148 Q190 100 240 145" fill="rgba(126,206,244,0.5)" stroke="#1A1D2E" strokeWidth="2.5" />
        <path id="fin-side" d="M170 225 Q150 265 190 270 Q195 245 200 230 Z" fill="#4ab8e8" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="eye-outer" cx="112" cy="192" r="22" fill="#ffffff" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle id="eye-pupil" cx="108" cy="190" r="12" fill="#333333" stroke="#1A1D2E" strokeWidth="1" />
        <circle cx="103" cy="185" r="4" fill="#ffffff" />
        <path id="mouth" d="M82 218 Q95 230 108 218" fill="none" stroke="#1A1D2E" strokeWidth="2.5" strokeLinecap="round" />
        <path id="scale1" d="M170 180 Q195 170 210 185" fill="none" stroke="rgba(26,29,46,0.3)" strokeWidth="1.5" />
        <path id="scale2" d="M205 180 Q228 170 243 185" fill="none" stroke="rgba(26,29,46,0.3)" strokeWidth="1.5" />
        <path id="scale3" d="M168 205 Q193 195 208 210" fill="none" stroke="rgba(26,29,46,0.3)" strokeWidth="1.5" />
        <path id="scale4" d="M203 205 Q228 195 243 210" fill="none" stroke="rgba(26,29,46,0.3)" strokeWidth="1.5" />
        <path id="seaweed1" d="M40 400 Q30 360 50 330 Q70 300 55 260" fill="none" stroke="#4caf50" strokeWidth="3" />
        <ellipse id="leaf1" cx="50" cy="350" rx="18" ry="10" fill="#81c784" stroke="#1A1D2E" strokeWidth="1.5" transform="rotate(-20,50,350)" />
        <path id="seaweed2" d="M360 400 Q370 370 350 340 Q330 310 355 280" fill="none" stroke="#4caf50" strokeWidth="3" />
        <ellipse id="leaf2" cx="350" cy="360" rx="18" ry="10" fill="#81c784" stroke="#1A1D2E" strokeWidth="1.5" transform="rotate(15,350,360)" />
      </svg>
    ),
  },
  {
    id: "rocket",
    title: "Space rocket",
    regions: 12,
    tag: "POP",
    tagAccent: true,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <rect x="155" y="160" width="90" height="150" rx="14" fill="none" stroke="white" strokeWidth="4" />
        <path d="M155 175 Q200 60 245 175 Z" fill="none" stroke="white" strokeWidth="4" />
        <circle cx="200" cy="220" r="28" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
        <path d="M155 280 L110 340 L155 330 Z" fill="none" stroke="white" strokeWidth="3.5" />
        <path d="M245 280 L290 340 L245 330 Z" fill="none" stroke="white" strokeWidth="3.5" />
        <path d="M178 310 Q188 355 200 375 Q212 355 222 310" fill="none" stroke="rgba(255,77,77,0.7)" strokeWidth="3" />
        <circle cx="320" cy="300" r="36" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <rect id="space" x="0" y="0" width="400" height="400" fill="#0d0a2e" stroke="none" />
        <circle id="star1" cx="30" cy="40" r="2.5" fill="#ffffff" />
        <circle id="star2" cx="80" cy="20" r="3" fill="#ffffff" />
        <circle id="star3" cx="355" cy="50" r="2.5" fill="#ffffff" />
        <circle id="star4" cx="325" cy="30" r="4" fill="#ffffff" />
        <circle id="star5" cx="20" cy="200" r="2.5" fill="#ffffff" />
        <circle id="star6" cx="368" cy="180" r="3" fill="#ffffff" />
        <circle id="star7" cx="50" cy="320" r="2.5" fill="#ffffff" />
        <circle id="star8" cx="350" cy="300" r="2.5" fill="#ffffff" />
        <circle id="planet" cx="330" cy="310" r="48" fill="#9c87d4" stroke="#1A1D2E" strokeWidth="2.5" />
        <ellipse id="planet-ring" cx="330" cy="310" rx="68" ry="17" fill="none" stroke="#c4b0e8" strokeWidth="3" />
        <rect id="rocket-body" x="155" y="160" width="90" height="150" rx="14" fill="#c4a8f0" stroke="#1A1D2E" strokeWidth="3" />
        <path id="nose" d="M155 175 Q200 60 245 175 Z" fill="#9b6ee0" stroke="#1A1D2E" strokeWidth="3" />
        <circle id="window-outer" cx="200" cy="220" r="28" fill="#b3d9ff" stroke="#1A1D2E" strokeWidth="3" />
        <circle id="window-inner" cx="200" cy="220" r="18" fill="#7ec8f5" stroke="#1A1D2E" strokeWidth="2" />
        <path id="fin-left" d="M155 280 L110 340 L155 330 Z" fill="#f4a261" stroke="#1A1D2E" strokeWidth="3" />
        <path id="fin-right" d="M245 280 L290 340 L245 330 Z" fill="#f4a261" stroke="#1A1D2E" strokeWidth="3" />
        <path id="flame-outer" d="M175 310 Q185 370 200 395 Q215 370 225 310 Z" fill="#ffd93d" stroke="#1A1D2E" strokeWidth="2" />
        <path id="flame-inner" d="M182 310 Q190 355 200 375 Q210 355 218 310 Z" fill="#FF4D4D" stroke="none" />
        <rect id="stripe" x="155" y="268" width="90" height="16" rx="3" fill="#7f5af0" stroke="#1A1D2E" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "sunflower",
    title: "Sunflower",
    regions: 16,
    tag: null,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <rect x="188" y="248" width="24" height="90" rx="8" fill="none" stroke="white" strokeWidth="3" />
        <path d="M188 290 Q140 270 128 240 Q165 255 188 278 Z" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <path d="M212 300 Q260 278 272 248 Q235 265 212 285 Z" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <ellipse cx="200" cy="200" rx="52" ry="52" fill="none" stroke="white" strokeWidth="4" />
        <circle cx="200" cy="200" r="32" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
          <line key={i} x1={200} y1={148} x2={200 + Math.sin((a * Math.PI) / 180) * 68} y2={200 - Math.cos((a * Math.PI) / 180) * 68} stroke={i % 2 === 0 ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.3)"} strokeWidth={i % 2 === 0 ? 3 : 2.5} transform={`rotate(${a} 200 200)`} />
        ))}
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <rect id="ground" x="0" y="320" width="400" height="80" fill="#c8e6a0" stroke="#1A1D2E" strokeWidth="2" />
        <rect id="stem" x="190" y="248" width="20" height="82" rx="8" fill="#8bc34a" stroke="#1A1D2E" strokeWidth="2.5" />
        <path id="leaf-left" d="M190 290 Q140 270 130 240 Q165 255 190 278 Z" fill="#a5d6a7" stroke="#1A1D2E" strokeWidth="2" />
        <path id="leaf-right" d="M210 300 Q260 278 270 248 Q235 265 210 285 Z" fill="#a5d6a7" stroke="#1A1D2E" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
          <ellipse
            key={i}
            id={`petal-${i}`}
            cx={200 + Math.sin((angle * Math.PI) / 180) * 88}
            cy={200 - Math.cos((angle * Math.PI) / 180) * 88}
            rx="22"
            ry="36"
            fill="#FFF176"
            stroke="#1A1D2E"
            strokeWidth="2"
            transform={`rotate(${angle}, ${200 + Math.sin((angle * Math.PI) / 180) * 88}, ${200 - Math.cos((angle * Math.PI) / 180) * 88})`}
          />
        ))}
        <circle id="center-outer" cx="200" cy="200" r="60" fill="#f5e642" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle id="center-mid" cx="200" cy="200" r="44" fill="#c8a000" stroke="#1A1D2E" strokeWidth="2" />
        <circle id="center-inner" cx="200" cy="200" r="30" fill="#8d5524" stroke="#1A1D2E" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "dinosaur",
    title: "Baby dino",
    regions: 11,
    tag: null,
    thumb: (
      <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
        <ellipse cx="210" cy="255" rx="110" ry="80" fill="none" stroke="white" strokeWidth="4" />
        <path d="M300 260 Q360 230 380 200 Q365 196 345 205 Q335 225 300 252 Z" fill="none" stroke="white" strokeWidth="4" />
        <path d="M130 200 Q110 160 115 120 Q140 115 155 130 Q148 165 148 200 Z" fill="none" stroke="white" strokeWidth="3.5" />
        <ellipse cx="120" cy="105" rx="45" ry="35" fill="none" stroke="white" strokeWidth="3.5" />
        <circle cx="102" cy="95" r="13" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <circle cx="98" cy="93" r="6" fill="rgba(255,255,255,0.9)" />
        <path d="M140 180 Q153 148 165 180" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <path d="M165 176 Q178 143 190 176" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
        <rect x="133" y="318" width="34" height="58" rx="11" fill="none" stroke="white" strokeWidth="3.5" />
        <rect x="193" y="323" width="34" height="58" rx="11" fill="none" stroke="white" strokeWidth="3.5" />
      </svg>
    ),
    colorSvg: (
      <svg id="coloring-svg" viewBox="0 0 400 400" style={{ display: "block", cursor: "crosshair" }}>
        <rect id="bg" x="0" y="0" width="400" height="400" fill="#e8f5e9" stroke="none" />
        <ellipse id="hill1" cx="100" cy="370" rx="130" ry="60" fill="#c8e6c9" stroke="#1A1D2E" strokeWidth="1.5" />
        <ellipse id="hill2" cx="320" cy="380" rx="120" ry="55" fill="#c8e6c9" stroke="#1A1D2E" strokeWidth="1.5" />
        <path id="tail" d="M300 260 Q360 230 380 200 Q365 196 345 205 Q335 225 300 252 Z" fill="#a8e6a0" stroke="#1A1D2E" strokeWidth="3" />
        <ellipse id="body" cx="210" cy="255" rx="110" ry="80" fill="#a8e6a0" stroke="#1A1D2E" strokeWidth="3" />
        <path id="spine1" d="M132 195 Q145 162 157 195" fill="#c8f5c0" stroke="#1A1D2E" strokeWidth="2" />
        <path id="spine2" d="M157 183 Q170 148 183 183" fill="#c8f5c0" stroke="#1A1D2E" strokeWidth="2" />
        <path id="spine3" d="M185 181 Q198 146 211 181" fill="#c8f5c0" stroke="#1A1D2E" strokeWidth="2" />
        <path id="neck" d="M130 200 Q110 160 115 120 Q140 115 155 130 Q148 165 148 200 Z" fill="#a8e6a0" stroke="#1A1D2E" strokeWidth="3" />
        <ellipse id="head" cx="120" cy="105" rx="45" ry="35" fill="#a8e6a0" stroke="#1A1D2E" strokeWidth="3" />
        <circle id="eye-outer" cx="102" cy="95" r="14" fill="#ffffff" stroke="#1A1D2E" strokeWidth="2" />
        <circle cx="98" cy="93" r="7" fill="#333333" />
        <circle cx="95" cy="90" r="2.5" fill="#ffffff" />
        <circle id="nostril" cx="82" cy="108" r="4" fill="#88c888" stroke="#1A1D2E" strokeWidth="1.5" />
        <path id="smile" d="M85 115 Q105 128 125 115" fill="none" stroke="#1A1D2E" strokeWidth="2.5" strokeLinecap="round" />
        <rect id="leg-fl" x="135" y="315" width="34" height="62" rx="12" fill="#88c888" stroke="#1A1D2E" strokeWidth="2.5" />
        <rect id="leg-fr" x="193" y="320" width="34" height="62" rx="12" fill="#88c888" stroke="#1A1D2E" strokeWidth="2.5" />
        <rect id="leg-bl" x="255" y="315" width="32" height="58" rx="12" fill="#88c888" stroke="#1A1D2E" strokeWidth="2.5" />
        <rect id="leg-br" x="293" y="318" width="30" height="58" rx="12" fill="#88c888" stroke="#1A1D2E" strokeWidth="2.5" />
        <circle id="spot1" cx="205" cy="235" r="14" fill="#c8f0c0" stroke="#1A1D2E" strokeWidth="1.5" />
        <circle id="spot2" cx="245" cy="262" r="11" fill="#c8f0c0" stroke="#1A1D2E" strokeWidth="1.5" />
        <circle id="spot3" cx="175" cy="265" r="9" fill="#c8f0c0" stroke="#1A1D2E" strokeWidth="1.5" />
      </svg>
    ),
  },
];

// ─── Sound Effect ─────────────────────────────────────────────────────────────
function playPop() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.setValueAtTime(520, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.07);
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    o.start(ctx.currentTime);
    o.stop(ctx.currentTime + 0.14);
  } catch (_) {}
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconBack = () => (
  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
    <path d="M10 13L5 8l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconUndo = () => (
  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
    <path d="M3 9a5 5 0 105 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M3 5v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconReset = () => (
  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
    <path d="M2 8a6 6 0 106-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 2l-2 2 2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconSave = () => (
  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
    <path d="M8 2v8M5 7l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconFill = () => (
  <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
    <path d="M3 17l4-4L14 6l3 3-7 7-4 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="16" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);
const IconZoomIn = () => (
  <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 9h4M9 7v4M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);
const IconZoomOut = () => (
  <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 9h4M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

// ─── Shared styles ────────────────────────────────────────────────────────────
const S = {
  // Buttons
  btnGhost: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#8B8FA8",
    padding: "7px 14px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "var(--font)",
    letterSpacing: "0.3px",
    transition: "all .2s",
  },
  btnPrimary: {
    background: "#FF4D4D",
    border: "none",
    color: "#fff",
    padding: "10px 22px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "var(--font)",
    letterSpacing: "0.3px",
    transition: "all .2s",
  },
  actionBtn: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#8B8FA8",
    padding: "6px 12px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "var(--font)",
    letterSpacing: "0.3px",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    transition: "all .2s",
  },
  actionBtnSave: {
    background: "#FF4D4D",
    border: "1px solid transparent",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "var(--font)",
    letterSpacing: "0.3px",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    transition: "all .2s",
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ColoringApp() {
  const [screen, setScreen] = useState("home"); // "home" | "studio"
  const [activePage, setActivePage] = useState(null);
  const [selected, setSelected] = useState("#FF4D4D");
  const [fills, setFills] = useState({});
  const [history, setHistory] = useState([]);
  const [zoom, setZoom] = useState(1);
  const [recents, setRecents] = useState([]);
  const [saved, setSaved] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const svgRef = useRef(null);

  const canvasSize = Math.round(380 * zoom);

  // Apply fill colours to live SVG
  useEffect(() => {
    if (screen !== "studio" || !svgRef.current) return;
    const svg = svgRef.current.querySelector("svg");
    if (!svg) return;
    Object.entries(fills).forEach(([id, color]) => {
      const el = svg.getElementById(id);
      if (el) el.style.fill = color;
    });
  }, [fills, screen, activePage]);

  // Click-to-fill handler
  useEffect(() => {
    if (screen !== "studio" || !svgRef.current) return;
    const svg = svgRef.current.querySelector("svg");
    if (!svg) return;

    const onClick = (e) => {
      const target = e.target.closest("[id]");
      if (!target || target.tagName.toLowerCase() === "svg") return;
      const id = target.id;
      if (!id) return;
      const prev = fills[id] || target.getAttribute("fill") || "#f5f5f5";
      if (prev === selected) return;
      setHistory((h) => [...h, { id, prev, next: selected }]);
      setFills((f) => ({ ...f, [id]: selected }));
      playPop();
      addRecent(selected);
    };

    // Hover highlight
    const onOver = (e) => {
      const t = e.target.closest("[id]");
      if (t && t.id && t.tagName.toLowerCase() !== "svg") {
        t.style.filter = "brightness(0.82)";
        t.style.cursor = "crosshair";
      }
    };
    const onOut = (e) => {
      const t = e.target.closest("[id]");
      if (t) t.style.filter = "";
    };

    svg.addEventListener("click", onClick);
    svg.addEventListener("mouseover", onOver);
    svg.addEventListener("mouseout", onOut);
    return () => {
      svg.removeEventListener("click", onClick);
      svg.removeEventListener("mouseover", onOver);
      svg.removeEventListener("mouseout", onOut);
    };
  }, [screen, selected, fills, activePage]);

  const addRecent = useCallback((c) => {
    setRecents((r) => {
      if (r[0] === c) return r;
      return [c, ...r.filter((x) => x !== c)].slice(0, 8);
    });
  }, []);

  const pickColor = (c) => {
    setSelected(c);
    addRecent(c);
  };

  const undo = () => {
    setHistory((h) => {
      if (!h.length) return h;
      const last = h[h.length - 1];
      setFills((f) => ({ ...f, [last.id]: last.prev }));
      return h.slice(0, -1);
    });
  };

  const reset = () => {
    setFills({});
    setHistory([]);
    if (svgRef.current) {
      svgRef.current.querySelectorAll("[id]").forEach((el) => {
        el.style.fill = "";
        el.style.filter = "";
      });
    }
  };

  const changeZoom = (delta) => {
    setZoom((z) => Math.min(1.75, Math.max(0.5, parseFloat((z + delta).toFixed(2)))));
  };

  const saveImage = () => {
    if (!svgRef.current) return;
    const svg = svgRef.current.querySelector("svg");
    if (!svg) return;
    const data = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const blob = new Blob([data], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      ctx.fillStyle = "#F8F7F4";
      ctx.fillRect(0, 0, 800, 800);
      ctx.drawImage(img, 0, 0, 800, 800);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${activePage.title.replace(/\s+/g, "_")}_colorburst.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    };
    img.src = url;
  };

  const openPage = (page) => {
    setActivePage(page);
    setFills({});
    setHistory([]);
    setZoom(1);
    setScreen("studio");
  };

  // ── HOME SCREEN ──────────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={{ minHeight: "100vh", background: "#0D0F1A", fontFamily: "var(--font)", color: "#fff" }}>
      <style>{`
        .cb-card { background:#1A1D2E; border:1px solid rgba(255,255,255,0.08); border-radius:12px; overflow:hidden; cursor:pointer; transition:transform .25s,border-color .25s; }
        .cb-card:hover { transform:translateY(-5px); border-color:rgba(255,77,77,0.45); }
        .cb-card:hover .cb-thumb-inner { transform:scale(1.04); }
        .cb-btn-ghost:hover { border-color:rgba(255,255,255,0.25) !important; color:#fff !important; }
        .cb-btn-primary:hover { background:#e63d3d !important; }
        .cb-action:hover { border-color:rgba(255,255,255,0.25) !important; color:#fff !important; }
      `}</style>

      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "#FF4D4D", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg viewBox="0 0 18 18" fill="none" width="18" height="18">
              <path d="M9 2C9 2 3 7 3 11a6 6 0 0012 0C15 7 9 2 9 2z" fill="white" opacity="0.9" />
              <circle cx="9" cy="11" r="2.2" fill="#FF4D4D" />
            </svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.5px" }}>
            Color<span style={{ color: "#FF4D4D" }}>Burst</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="cb-btn-ghost" style={S.btnGhost}>How it works</button>
          <button className="cb-btn-primary" style={{ ...S.btnPrimary, padding: "8px 18px", fontSize: "12px" }} onClick={() => activePage ? setScreen("studio") : openPage(PAGES[0])}>
            Open studio
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ padding: "56px 32px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -10, top: -20, fontSize: 160, fontWeight: 800, color: "rgba(255,255,255,0.02)", pointerEvents: "none", letterSpacing: -8, userSelect: "none" }}>06</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 600, color: "#FF4D4D", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 }}>
          <span style={{ width: 24, height: 1, background: "#FF4D4D", display: "block" }} />
          Creative studio
        </div>
        <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-1px", marginBottom: 16 }}>
          Paint without<br />
          <em style={{ color: "#FF4D4D", fontStyle: "normal" }}>limits.</em>
        </h1>
        <p style={{ fontSize: 14, color: "#8B8FA8", maxWidth: 400, lineHeight: 1.7, marginBottom: 24 }}>
          Six hand-crafted illustrations, infinite colour combinations. Click any region, pick a shade, and make it yours.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="cb-btn-primary" style={S.btnPrimary} onClick={() => openPage(PAGES[0])}>Start coloring</button>
          <button className="cb-btn-ghost" style={{ ...S.btnGhost, color: "#fff", padding: "10px 22px", fontSize: "13px" }}>Watch demo</button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(255,255,255,0.08)", margin: "0 32px 32px", borderRadius: 8, overflow: "hidden" }}>
        {[["6", "Illustrations"], ["42", "Colours"], ["Free", "Forever"]].map(([num, label]) => (
          <div key={label} style={{ background: "#1A1D2E", padding: 16, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{num}</div>
            <div style={{ fontSize: 10, fontWeight: 500, color: "#8B8FA8", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* GALLERY HEADER */}
      <div style={{ padding: "0 32px 20px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#8B8FA8" }}>Choose an illustration</div>
        <div style={{ fontSize: 11, color: "#8B8FA8" }}>6 scenes</div>
      </div>

      {/* GALLERY GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12, padding: "0 32px 48px" }}>
        {PAGES.map((page) => (
          <div key={page.id} className="cb-card" onClick={() => openPage(page)} onMouseEnter={() => setHoveredCard(page.id)} onMouseLeave={() => setHoveredCard(null)}>
            <div style={{ height: 150, background: "#252840", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              {page.tag && (
                <div style={{
                  position: "absolute", top: 10, left: 10,
                  background: page.tagAccent ? "rgba(255,77,77,0.15)" : "#0D0F1A",
                  border: `1px solid ${page.tagAccent ? "rgba(255,77,77,0.3)" : "rgba(255,255,255,0.08)"}`,
                  color: page.tagAccent ? "#FF4D4D" : "#8B8FA8",
                  borderRadius: 4, padding: "3px 8px", fontSize: 10, fontWeight: 600, letterSpacing: "0.5px",
                }}>
                  {page.tag}
                </div>
              )}
              <div className="cb-thumb-inner" style={{ transition: "transform .3s", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                <div style={{ width: 110, height: 110 }}>{page.thumb}</div>
              </div>
            </div>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{page.title}</div>
              <div style={{ fontSize: 11, color: "#8B8FA8", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#FF4D4D", display: "inline-block" }} />
                {page.regions} regions
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 12, color: "#8B8FA8" }}>
          <span style={{ color: "#FF4D4D", fontWeight: 700 }}>ColorBurst</span> Studio
        </div>
        <div style={{ fontSize: 11, color: "#8B8FA8", letterSpacing: "0.5px" }}>Free to use · No sign-up required</div>
      </div>
    </div>
  );

  // ── STUDIO SCREEN ─────────────────────────────────────────────────────────────
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#0D0F1A", fontFamily: "var(--font)", overflow: "hidden" }}>
      <style>{`
        .cb-action:hover { border-color:rgba(255,255,255,0.25) !important; color:#fff !important; }
        .cb-tool:hover, .cb-tool.active { background:#252840 !important; border-color:rgba(255,255,255,0.12) !important; color:#fff !important; }
        .cb-swatch:hover { transform:scale(1.25) !important; z-index:2; position:relative; }
        .cb-swatch.sel { outline:2px solid #fff; outline-offset:2px; transform:scale(1.1); }
        .cb-swatch-sm:hover { transform:scale(1.2); }
        .cb-zoom:hover { background:#252840 !important; color:#fff !important; }
        #coloring-svg [id]:hover { cursor:crosshair; }
      `}</style>

      {/* TOP BAR */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "#0D0F1A", flexShrink: 0, flexWrap: "wrap" }}>
        <button className="cb-action" style={S.actionBtn} onClick={() => setScreen("home")}>
          <IconBack /> Gallery
        </button>
        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.08)" }} />
        <div style={{ fontSize: 13, fontWeight: 700, flex: 1, color: "#fff", minWidth: 100 }}>
          {activePage?.title} — coloring studio
        </div>

        {/* Zoom */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#1A1D2E", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "3px 6px" }}>
          <button className="cb-zoom" style={{ width: 24, height: 24, background: "transparent", border: "none", color: "#8B8FA8", cursor: "pointer", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, transition: "all .15s" }} onClick={() => changeZoom(-0.25)}>−</button>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", minWidth: 38, textAlign: "center" }}>{Math.round(zoom * 100)}%</span>
          <button className="cb-zoom" style={{ width: 24, height: 24, background: "transparent", border: "none", color: "#8B8FA8", cursor: "pointer", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, transition: "all .15s" }} onClick={() => changeZoom(0.25)}>+</button>
        </div>

        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.08)" }} />

        <button className="cb-action" style={S.actionBtn} onClick={undo} disabled={!history.length} title="Undo last fill">
          <IconUndo /> Undo
        </button>
        <button className="cb-action" style={S.actionBtn} onClick={reset} title="Reset canvas">
          <IconReset /> Reset
        </button>
        <button style={saved ? { ...S.actionBtnSave, background: "#22c55e" } : S.actionBtnSave} onClick={saveImage} title="Download PNG">
          <IconSave /> {saved ? "Saved!" : "Save PNG"}
        </button>
      </div>

      {/* BODY */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>
        {/* Left tool rail */}
        <div style={{ width: 54, background: "#0D0F1A", borderRight: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 0", gap: 6, flexShrink: 0 }}>
          <div className="cb-tool active" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#FF4D4D", transition: "all .2s" }} title="Fill tool">
            <IconFill />
          </div>
          <div style={{ width: 28, height: 1, background: "rgba(255,255,255,0.08)", margin: "4px 0" }} />
          <div className="cb-tool" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#8B8FA8", transition: "all .2s" }} onClick={() => changeZoom(0.25)} title="Zoom in">
            <IconZoomIn />
          </div>
          <div className="cb-tool" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#8B8FA8", transition: "all .2s" }} onClick={() => changeZoom(-0.25)} title="Zoom out">
            <IconZoomOut />
          </div>
          <div style={{ width: 28, height: 1, background: "rgba(255,255,255,0.08)", margin: "4px 0" }} />
          <div className="cb-tool" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#8B8FA8", transition: "all .2s" }} onClick={reset} title="Reset canvas">
            <IconReset />
          </div>
        </div>

        {/* Canvas */}
        <div style={{ flex: 1, background: "#1A1D2E", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "auto" }}>
          <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "5px 14px", fontSize: 11, color: "#8B8FA8", whiteSpace: "nowrap", pointerEvents: "none" }}>
            Click any region to fill with the selected colour
          </div>
          <div
            ref={svgRef}
            style={{
              width: canvasSize,
              height: canvasSize,
              background: "#F8F7F4",
              borderRadius: 12,
              boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 24px 64px rgba(0,0,0,0.5)",
              overflow: "hidden",
              flexShrink: 0,
              transition: "width .2s, height .2s",
            }}
          >
            {activePage && (
              <div style={{ width: canvasSize, height: canvasSize }}>
                {/* Render the colour SVG at the right size */}
                <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left", width: 380, height: 380 }}>
                  {activePage.colorSvg}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right colour panel */}
        <div style={{ width: 196, background: "#0D0F1A", borderLeft: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
          {/* Active colour */}
          <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "#8B8FA8", marginBottom: 10 }}>Active colour</div>
            <div style={{ width: "100%", height: 48, borderRadius: 8, background: selected, border: "1px solid rgba(255,255,255,0.15)", transition: "background .2s" }} />
            <div style={{ fontSize: 12, fontWeight: 600, color: "#8B8FA8", textAlign: "center", marginTop: 7, letterSpacing: 1 }}>{selected}</div>
          </div>

          {/* Palette */}
          <div style={{ padding: "12px 16px 4px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "#8B8FA8", marginBottom: 10 }}>Palette</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 5, padding: "10px 16px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)", overflowY: "auto" }}>
            {PALETTE.map((c) => (
              <div key={c} className={`cb-swatch${c === selected ? " sel" : ""}`}
                style={{ height: 22, borderRadius: 4, background: c, cursor: "pointer", border: "1.5px solid transparent", transition: "transform .15s" }}
                onClick={() => pickColor(c)}
                title={c}
              />
            ))}
          </div>

          {/* Recent */}
          {recents.length > 0 && (
            <div style={{ padding: "12px 16px" }}>
              <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "#8B8FA8", marginBottom: 8 }}>Recent</div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {recents.map((c, i) => (
                  <div key={`${c}-${i}`} className="cb-swatch-sm"
                    style={{ width: 20, height: 20, borderRadius: 4, background: c, border: "1.5px solid transparent", cursor: "pointer", transition: "transform .15s" }}
                    onClick={() => pickColor(c)}
                    title={c}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Scene switcher */}
          <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "12px 16px" }}>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "#8B8FA8", marginBottom: 8 }}>Switch scene</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {PAGES.map((p) => (
                <button key={p.id} onClick={() => openPage(p)}
                  style={{
                    background: activePage?.id === p.id ? "#1A1D2E" : "transparent",
                    border: activePage?.id === p.id ? "1px solid rgba(255,77,77,0.3)" : "1px solid transparent",
                    color: activePage?.id === p.id ? "#fff" : "#8B8FA8",
                    borderRadius: 6, padding: "5px 10px", fontSize: 11, fontWeight: 500,
                    cursor: "pointer", fontFamily: "var(--font)", textAlign: "left",
                    transition: "all .15s",
                  }}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
