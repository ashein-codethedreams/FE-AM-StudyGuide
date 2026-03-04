export default function Tag({ variant = "blue", children }) {
    return <span className={`tag tag-${variant}`}>{children}</span>;
}
