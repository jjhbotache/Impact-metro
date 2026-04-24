export function ProjectNameInput({ projectName, onProjectNameChange }) {
  return (
    <>
      <label htmlFor="communitySoftware" className="sr-only">
        Nombre del proyecto comunitario
      </label>
      <input
        type="text"
        id="communitySoftware"
        name="communitySoftware"
        value={projectName}
        onChange={(event) => onProjectNameChange(event.target.value)}
        placeholder="Nombre del proyecto"
        className="ml-2 inline-block w-[220px] max-w-full border-0 border-b border-[#c8f06066] bg-transparent px-1.5 py-0.5 font-mono-display text-xs normal-case tracking-normal text-[#c8f060] outline-none transition-all placeholder:text-[#7a7b7477] hover:border-[#c8f06099] focus:border-[#c8f060] focus:shadow-[0_0_8px_rgba(200,240,96,0.25)]"
        aria-label="Nombre del proyecto comunitario"
      />
    </>
  );
}
