import type { SenderInfo } from "../type";
import { DialCodeCreatable } from "./DialCodeCreatable";

export const SenderDetailsForm = ({
  senderInfo,
  onChangeSender,
}: {
  senderInfo: SenderInfo;
  onChangeSender: (patch: Partial<SenderInfo>) => void;
}) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
    <div className="border-b border-slate-100 bg-white px-4 py-3">
      <h2 className="text-sm font-semibold leading-snug text-slate-900">
        Sender details<span className="text-red-500">*</span>
      </h2>
    </div>
    <div className="flex flex-col gap-3 bg-white px-4 py-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div className="min-w-0 flex-1">
        <label
          className="mb-1.5 block text-xs font-medium text-slate-600"
          htmlFor="lead-sender-name"
        >
          Name<span className="text-red-500">*</span>
        </label>
        <input
          id="lead-sender-name"
          className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          value={senderInfo.name ?? ""}
          onChange={(e) => onChangeSender({ name: e.target.value })}
          autoComplete="name"
        />
      </div>
      <div className="min-w-0 flex-1">
        <label
          className="mb-1.5 block text-xs font-medium text-slate-600"
          htmlFor="lead-sender-email"
        >
          Email id<span className="text-red-500">*</span>
        </label>
        <input
          id="lead-sender-email"
          type="email"
          className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          value={senderInfo.email ?? ""}
          onChange={(e) => onChangeSender({ email: e.target.value })}
          autoComplete="email"
        />
      </div>
      <div className="min-w-0 flex-1">
        <label
          className="mb-1.5 block text-xs font-medium text-slate-600"
          htmlFor="lead-sender-phone"
        >
          Phone<span className="text-red-500">*</span>
        </label>
        <div className="flex min-w-0 gap-2">
          <DialCodeCreatable
            id="lead-sender-dial"
            value={senderInfo.dialCode ?? "+974"}
            onChange={(dial) => onChangeSender({ dialCode: dial })}
          />
          <input
            id="lead-sender-phone"
            type="tel"
            inputMode="numeric"
            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 flex-1"
            value={senderInfo.phone ?? ""}
            onChange={(e) => onChangeSender({ phone: e.target.value })}
            autoComplete="tel-national"
          />
        </div>
      </div>
    </div>
  </section>
);
