import { Spinner } from "../ui/spinner";

export default function PageSpinner() {
  return (
    <div className="flex justify-center items-center h-[calc(100dvh-5rem)]">
      <Spinner className="size-8" />
    </div>
  );
}
