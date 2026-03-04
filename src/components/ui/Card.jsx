import Tag from "./Tag";

export default function Card({ title, tag, tagVariant, children, style }) {
    return (
        <div className="card" style={style}>
            {title && (
                <h3>
                    {title}
                    {tag && <Tag variant={tagVariant}>{tag}</Tag>}
                </h3>
            )}
            {children}
        </div>
    );
}
