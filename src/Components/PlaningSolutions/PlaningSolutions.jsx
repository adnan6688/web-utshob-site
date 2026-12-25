import { FaArrowRight } from "react-icons/fa6";
import { PLANNER_ROUTE } from "../../constants/seoHome";

const defaultPlanningSolutions = [
    {
        id: "01",
        title: "Event Planner",
        description:
            "Plan the services and requirements needed for an event and arrange them through Utshob.",
        cta: "Explore Event Planning",
        background: "bg-white",
        badge: "pink",
        route: "event-planner",
        href: PLANNER_ROUTE("event-planner"),
    },
    {
        id: "02",
        title: "Wedding Planner",
        description:
            "Organize requirements for Holud, Wedding, Reception and other wedding programs.",
        cta: "Explore Wedding Planning",
        background: "bg-white",
        badge: "pink",
        route: "wedding-planner",
        href: PLANNER_ROUTE("wedding-planner"),
    },
    {
        id: "03",
        title: "Birthday Party Planner",
        description:
            "Bring together decoration, cake, photography and other birthday requirements.",
        cta: "Explore Birthday Planning",
        background: "bg-[#F1F7F6]",
        badge: "plain",
        route: "birthday-planner",
        href: PLANNER_ROUTE("birthday-planner"),
    },
    {
        id: "04",
        title: "Corporate Event Management",
        description:
            "Explore services for meetings, launches, celebrations, conferences and other corporate events.",
        cta: "Explore Corporate Events",
        background: "bg-white",
        badge: "pink",
        route: "corporate-event-management",
        href: PLANNER_ROUTE("corporate-event-management"),
    },
];

function PlanningCard({ item }) {
    return (
        <a
            href={item.href}
            aria-label={item.cta || `Explore ${item.title}`}
            className={`group flex h-full flex-col gap-y-3 rounded-[18px] border border-[#D6E5E2] p-5 shadow-[0_6px_20px_rgba(17,24,39,0.08)] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-[#E62E77] hover:shadow-[0_12px_28px_rgba(230,46,119,0.12)] active:translate-y-0 active:scale-[0.98] ${item.background}`}
        >
            <span
                className={`inline-flex h-5 w-8 items-center justify-center rounded-full font-semibold ${
                    item.badge === "pink"
                        ? "bg-[#E62E77] text-white"
                        : "bg-[#E8EFED] text-[#111318]"
                }`}
            >
                {item.id}
            </span>

            <h3 className="text-[18px] font-semibold leading-[18px] tracking-normal text-[#18181B] sm:leading-[145%]">
                {item.title}
            </h3>

            <p className="text-[13px] font-normal leading-[15px] tracking-normal text-[#626773] sm:leading-[145%]">
                {item.description}
            </p>

            <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#111318] transition-colors duration-300 group-hover:text-[#E62E77]">
                {item.cta}
                <FaArrowRight
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                />
            </span>
        </a>
    );
}

export default function PlanningSolutions({
    title = "Planning an Entire Event?",
    description = "Explore planning solutions for weddings, birthdays, corporate events and other occasions, and understand which services you may need for each part of your event.",
    items = defaultPlanningSolutions,
}) {
    return (
        <section
            id="planning-solutions"
            aria-labelledby="planning-solutions-heading"
            className="w-full bg-white px-2 md:px-0"
        >
            <div className="flex flex-col gap-y-[22px]">
                <div className="flex flex-col gap-y-3">
                    <h2
                        id="planning-solutions-heading"
                        className="text-2xl font-bold leading-[145%] tracking-normal text-[#111318] sm:text-3xl"
                    >
                        {title}
                    </h2>

                    <p className="text-[16px] font-normal leading-[145%] tracking-normal text-[#626773]">
                        {description}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[14px]">
                    {items.map((item) => (
                        <PlanningCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}