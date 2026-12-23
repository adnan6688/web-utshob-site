
import { useState, useRef, useEffect } from "react";
import { Plus, Minus } from "lucide-react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import "./../../style/QuestionAns.css";

const QuestionAns = ({
    title,
    faqs = [],
    en_Or_bn,
    limit = 5,
    bg = ""
}) => {
    const [openIndex, setOpenIndex] = useState(null);
    const [showAll, setShowAll] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const sectionRef = useRef(null);

    const visibleFaqs = showAll ? faqs : faqs.slice(0, limit);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    const toggleFaq = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <div
            ref={sectionRef}
            className={`question-section ${isVisible ? "faq-visible" : ""}`}
            lang={en_Or_bn === "bn" ? "bn" : "en"}
        >
            <h2 className="question-section-title">
                {title}
            </h2>

            <div className="faq-list">
                {visibleFaqs.map((item, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div
                            key={`${item.q}-${index}`}
                            className={`faq-item ${isOpen ? "" : ""} ${bg === "white" ? "faq-white" : ""
                                }`}
                            style={{ "--faq-index": index }}
                        >
                            <button
                                type="button"
                                className="faq-question"
                                onClick={() => toggleFaq(index)}
                                aria-expanded={isOpen}
                            >
                                <span className="faq-question-text">
                                    {item.q}
                                </span>

                                <span className={`faq-icon ${isOpen ? "active" : ""}`}>
                                    {isOpen ? (
                                        <Minus className="w-4 h-4" />
                                    ) : (
                                        <Plus className="w-4 h-4" />
                                    )}
                                </span>
                            </button>

                            <div
                                className={`faq-answer-wrapper ${isOpen ? "faq-answer-open" : ""
                                    }`}
                                aria-hidden={!isOpen}
                            >
                                <div className="faq-answer-inner">
                                    <p className="faq-answer">
                                        {item.a}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {faqs.length > limit && (
                <button
                    type="button"
                    onClick={() => {
                        setShowAll((prev) => !prev);
                        setOpenIndex(null);
                    }}
                    className="faq-show-more"
                >
                    {showAll ? (
                        <>
                            {en_Or_bn === "bn" ? "কম প্রশ্ন দেখুন" : "Show Less"}
                            <FaArrowUp size={12} />
                        </>
                    ) : (
                        <>
                            {en_Or_bn === "bn" ? "আরও প্রশ্ন দেখুন" : "Show more questions"}
                            <FaArrowDown size={12} />
                        </>
                    )}
                </button>
            )}
        </div>
    );
};

export default QuestionAns;
