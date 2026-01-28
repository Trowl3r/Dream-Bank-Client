import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import Action from "./action";

export default function QuickActions() {
  function onSend() {
    console.log("Implement onSend");
  }

  function onReceive() {
    console.log("Implement onSend");
  }

  function onPay() {
    console.log("Implement onSend");
  }

  return (
    <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-6">
      <Action
        onClick={onSend}
        icon={
          <ArrowUpRight
            className="h-6 w-6 text-white sm:h-7 sm:w-7"
            strokeWidth={2.5}
          />
        }
        label="Send"
      />

      <Action
        onClick={onReceive}
        icon={
          <ArrowDownLeft
            className="h-6 w-6 text-white sm:h-7 sm:w-7"
            strokeWidth={2.5}
          />
        }
        label="Receive"
      />

      <Action
        onClick={onPay}
        icon={
          <Wallet
            className="h-6 w-6 text-white sm:h-7 sm:w-7"
            strokeWidth={2.5}
          />
        }
        label="Pay"
      />
    </div>
  );
}
