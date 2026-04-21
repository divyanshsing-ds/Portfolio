import { Component } from 'react';

class CanvasErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.warn('3D Canvas failed to render:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="text-center px-8 py-10 rounded-3xl border border-white/10 bg-white/5 max-w-sm">
                        <div className="text-5xl mb-4">🖥️</div>
                        <p className="text-white font-bold text-lg mb-2">3D View Unavailable</p>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Your browser doesn't support WebGL or 3D rendering.
                            The rest of the portfolio is fully accessible below.
                        </p>
                        <a href="#about" className="btn mt-6 inline-block py-3 px-6 text-sm">
                            Explore Portfolio
                        </a>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default CanvasErrorBoundary;
