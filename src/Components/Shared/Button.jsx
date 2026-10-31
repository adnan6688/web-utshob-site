import React from 'react';

const Button = ({
    children,
    className = "",
    onClick,
    type = "button",
    img = '',
    disabled = false
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex items-center justify-center   bg-[#E11D74] hover:bg-[#C01560]  font-medium text-base rounded-2xl transition-all duration-200 shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none font-inter ${className}`}
        >
            {img && (
                <span className=" rounded-full border-4 border-white flex items-center justify-center ">
                    <img
                        src={img}
                        className="rounded-full w-7"
                    />
                </span>
            )}
            <span>{children}</span>

        </button>
    );
};

export default Button;