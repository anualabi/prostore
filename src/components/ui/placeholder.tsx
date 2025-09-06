import { LucideMessageSquareWarning } from "lucide-react";
import { cloneElement } from "react";

type PlaceholderProps = Readonly<{
  label: string;
  icon?: React.ReactElement<React.SVGProps<SVGSVGElement>>;
  button?: React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>;
}>;

export function Placeholder({
  label,
  icon = <LucideMessageSquareWarning />,
  button = <button />,
}: PlaceholderProps) {
  return (
    <div className="flex-1 self-center flex flex-col h-full items-center justify-center gap-y-2">
      {cloneElement(icon, {
        className: "w-16 h-16",
      })}
      <h2 className="text-lg text-center">{label}</h2>
      {cloneElement(button, {
        className: "h-10",
      })}
    </div>
  );
}
