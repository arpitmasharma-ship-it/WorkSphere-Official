function SectionHeading({ title, description }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold">
        {title}
      </h3>

      {description && (
        <p className="mt-1 text-sm text-[#747686]">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;

/* 
Props:
- title — the heading text.
- description — optional supporting text.
 */