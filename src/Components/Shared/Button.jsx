
const Button = ({ children, className = "", onClick, type = "button" }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`inline-flex items-center justify-center font-inter transition-all ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
