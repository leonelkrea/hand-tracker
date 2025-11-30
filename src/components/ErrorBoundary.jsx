import React from 'react';

/**
 * Error Boundary para capturar y mostrar errores de React
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(_error) { // eslint-disable-line no-unused-vars
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary capturó un error:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
        // Recargar la página para resetear completamente
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary">
                    <div className="error-content">
                        <h1>😕 Algo salió mal</h1>
                        <p>Lo sentimos, ocurrió un error inesperado en la aplicación.</p>

                        {this.state.error && (
                            <details className="error-details">
                                <summary>Detalles del error (para desarrolladores)</summary>
                                <pre>{this.state.error.toString()}</pre>
                                {this.state.errorInfo && (
                                    <pre>{this.state.errorInfo.componentStack}</pre>
                                )}
                            </details>
                        )}

                        <div className="error-actions">
                            <button
                                className="btn-primary"
                                onClick={this.handleReset}
                            >
                                🔄 Recargar aplicación
                            </button>
                        </div>

                        <div className="error-help">
                            <p>Si el problema persiste:</p>
                            <ul>
                                <li>Verifica que tu navegador esté actualizado</li>
                                <li>Asegúrate de dar permisos de cámara</li>
                                <li>Intenta con otro navegador</li>
                            </ul>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
