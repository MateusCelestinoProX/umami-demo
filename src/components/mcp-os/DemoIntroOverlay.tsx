'use client';

import React, { useState, useEffect } from 'react';

export function DemoIntroOverlay() {
  const [visivel, setVisivel] = useState(true);
  const [saindo, setSaindo] = useState(false);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    if (!visivel || saindo) return;

    const intervalo = setInterval(() => {
      setProgresso((prev) => {
        if (prev >= 100) {
          clearInterval(intervalo);
          return 100;
        }
        return prev + 2;
      });
    }, 35);

    return () => clearInterval(intervalo);
  }, [visivel, saindo]);

  useEffect(() => {
    if (progresso >= 100 && visivel && !saindo) {
      const autoTimer = setTimeout(() => {
        entrarNaDemo();
      }, 900);
      return () => clearTimeout(autoTimer);
    }
  }, [progresso, visivel, saindo]);

  const entrarNaDemo = () => {
    if (saindo) return;
    setSaindo(true);
    setTimeout(() => {
      setVisivel(false);
      setSaindo(false);
    }, 600);
  };

  const reiniciarDemo = () => {
    setProgresso(0);
    setSaindo(false);
    setVisivel(true);
  };

  if (!visivel) {
    return (
      <div
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <button
          type="button"
          onClick={reiniciarDemo}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '16px',
            fontSize: '12px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.85)',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          title="Reiniciar apresentação inicial de portfólio"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.7 }}
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Modo Demo</span>
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: 'transparent',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: saindo ? 0 : 1,
        transform: saindo ? 'scale(0.98)' : 'scale(1)',
        filter: saindo ? 'blur(8px)' : 'none',
        pointerEvents: saindo ? 'none' : 'auto',
      }}
    >
      {/* Box Exclusivamente Vidro / Pure Glassmorphism */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '440px',
          borderRadius: '24px',
          padding: '32px',
          textAlign: 'center',
          userSelect: 'none',
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(36px) saturate(190%)',
          WebkitBackdropFilter: 'blur(36px) saturate(190%)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(255, 255, 255, 0.05)',
        }}
      >
        {/* Top Tag Monocromática */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 12px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontSize: '10px',
              fontFamily: 'monospace',
              letterSpacing: '1px',
              color: 'rgba(255, 255, 255, 0.8)',
              textTransform: 'uppercase',
            }}
          >
            <span>PORTFÓLIO · DEMO INTERATIVA</span>
          </div>
        </div>

        {/* Nome / Título Limpo */}
        <div style={{ marginBottom: '24px' }}>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.5px',
              color: '#ffffff',
              margin: '0 0 6px 0',
            }}
          >
            Umami Analytics
          </h1>
          <p
            style={{
              fontSize: '13px',
              fontWeight: 300,
              color: 'rgba(255, 255, 255, 0.6)',
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            Privacy-Focused Real-Time Analytics &amp; WebGL Shaders
          </p>
        </div>

        {/* Loading Minimalista e Elegante */}
        <div style={{ marginBottom: '24px', textAlign: 'left' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '11px',
              fontFamily: 'monospace',
              color: 'rgba(255, 255, 255, 0.5)',
              marginBottom: '8px',
              padding: '0 2px',
            }}
          >
            <span>
              {progresso < 100 ? 'Inicializando ambiente analítico...' : 'Ambiente pronto.'}
            </span>
            <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontWeight: 600 }}>
              {progresso}%
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '9999px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '1px',
            }}
          >
            <div
              style={{
                width: `${progresso}%`,
                height: '100%',
                background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.6) 0%, #ffffff 50%, rgba(255, 255, 255, 0.9) 100%)',
                borderRadius: '9999px',
                transition: 'width 0.15s ease-out',
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.4)',
              }}
            />
          </div>
        </div>

        {/* Botão de Ação em Vidro Puro */}
        <button
          type="button"
          onClick={entrarNaDemo}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 20px',
            borderRadius: '16px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffffff',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
          }}
        >
          <span>Explorar Demonstração</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.8 }}
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}
