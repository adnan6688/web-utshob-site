
const Button = ({
    children,
    className = "hover:cursor-pointer",
    onClick,
    type = "button",
    img = "",
    disabled = false,
    href,
    target = "",
    rel,
}) => {
    const commonClassName = `inline-flex hover:cursor-pointer items-center justify-center rounded-2xl font-inter font-medium shadow-sm transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 w-fit ${className}`;

    const content = (
        <>
            {img && (
                <span className="flex items-center justify-center rounded-full border-4 border-white">
                    <img
                        src={img}
                        alt=""
                        aria-hidden="true"
                        width="28"
                        height="28"
                        className="w-7 rounded-full"
                    />
                </span>
            )}

            <span>{children}</span>
        </>
    );

    // Render anchor only when href is provided
    if (href) {
        return (
            <a
                href={disabled ? undefined : href}
                target={target}
                rel={
                    rel ||
                    (target === "_blank"
                        ? "noopener noreferrer"
                        : undefined)
                }
                className={commonClassName}
                onClick={disabled ? undefined : onClick}
                aria-disabled={disabled}
                tabIndex={disabled ? -1 : undefined}
                style={
                    disabled
                        ? {
                              pointerEvents: "none",
                              opacity: 0.5,
                          }
                        : undefined
                }
            >
                {content}
            </a>
        );
    }

    // Render normal button when href is not provided
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={commonClassName}
        >
            {content}
        </button>
    );
};

export default Button;
