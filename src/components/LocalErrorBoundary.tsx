import React, { ErrorInfo, ReactNode } from "react";
import Logo from "./Logo";

interface Props {
  children: ReactNode;
  fallbackName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class LocalErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("LocalErrorBoundary caught an unhandled rendering crash:", error, errorInfo);
  }

  private handleReset = () => {
    (this as any).setState({ hasError: false, error: null });
    window.location.hash = "#home";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="py-12 px-4 max-w-lg mx-auto text-center font-gmarket select-none">
          <div className="bg-[#0c0c0c] border border-red-900/40 p-8 rounded-lg shadow-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-red-900/10 rounded-full blur-2xl" />
            
            <div className="flex justify-center mb-6">
              <Logo className="h-12 opacity-80" />
            </div>

            <span className="font-mono text-[9px] text-red-500 tracking-[0.4em] block uppercase mb-2">
              COMPUTATIONAL SECTOR COMPROMISED
            </span>
            
            <h1 className="font-bebas text-3xl tracking-widest text-white uppercase italic">
              PANEL RENDER ERROR
            </h1>
            
            <div className="w-12 h-[2px] bg-red-800 mx-auto mt-3 mb-4" />

            <p className="text-zinc-400 font-poppins text-xs leading-relaxed mb-6">
              An unhandled exception occurred rendering this panel. All safety protocols have isolated the failure so you can keep navigating the ring.
            </p>

            {this.state.error && (
              <div className="bg-black/60 border border-white/5 rounded p-3 text-left font-mono text-[10px] text-zinc-500 overflow-x-auto max-h-32 mb-6 whitespace-pre-wrap leading-normal">
                {this.state.error.toString()}
              </div>
            )}

            <button
              onClick={this.handleReset}
              className="w-full bg-[#111] hover:bg-[#1c1c1c] text-white border border-white/10 font-mono text-xs font-black tracking-widest py-3 uppercase transition-all duration-300 rounded cursor-pointer"
            >
              RETURN TO CENTER RING
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
