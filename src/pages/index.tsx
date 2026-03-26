import Head from "next/head";
import { useState } from "react";
import { api } from "~/utils/api";

const BED_BATH_OPTIONS = [1, 2, 3, 4, 5, 6] as const;
const PRICE_MAX = 1050000; // 1,000,000+ at the top
const PRICE_STEP = 25000;

function formatPrice(value: number) {
  if (value >= 1000000) return "$1,000,000+";
  return "$" + value.toLocaleString();
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: number | "";
  onChange: (val: number) => void;
  options: readonly number[];
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-[#72595E]">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="rounded-lg border border-[#AA979C] bg-white px-3 py-2.5 text-[#2A2223] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
        required
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((n) => (
          <option key={n} value={n}>
            {n === 6 ? "6+" : n}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Home() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [bedsMin, setBedsMin] = useState<number | "">("");
  const [bedsMax, setBedsMax] = useState<number | "">("");
  const [bathsMin, setBathsMin] = useState<number | "">("");
  const [bathsMax, setBathsMax] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState(500000);
  const [desiredLocation, setDesiredLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const createLead = api.lead.create.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bedsMin === "" || bedsMax === "" || bathsMin === "" || bathsMax === "") return;

    createLead.mutate({
      firstName,
      lastName,
      email,
      phone,
      currentAddress: currentAddress || undefined,
      priceMax,
      bedsMin,
      bedsMax,
      bathsMin,
      bathsMax,
      desiredLocation,
    });
  };

  if (submitted) {
    return (
      <>
        <Head>
          <title>Thank You</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <main className="flex min-h-screen items-center justify-center bg-[#F5F1F2] px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#670038]/10">
              <svg
                className="h-8 w-8 text-[#670038]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="mb-2 font-[family-name:var(--font-marcellus)] text-2xl text-[#2A2223]">
              Thank you, {firstName}!
            </h2>
            <p className="text-[#72595E]">
              We&apos;ve received your information. You&apos;ll start receiving
              listing notifications that match your preferences.
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Client Input</title>
        <meta
          name="description"
          content="New client input form for property search preferences."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="flex min-h-screen items-center justify-center bg-[#F5F1F2] px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="mb-8 text-center">
            <h1 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#670038] sm:text-4xl">
              New Client Input
            </h1>
            <p className="mt-2 text-lg text-[#72595E]">
              Please fill out the information below so we can start finding
              properties that match your needs.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-2xl bg-white p-6 shadow-lg sm:p-8"
          >
            {/* Contact Information */}
            <div>
              <h2 className="mb-4 font-[family-name:var(--font-marcellus)] text-lg text-[#2A2223]">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#72595E]">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#72595E]">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Smith"
                    className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#72595E]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#72595E]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 123-4567"
                    className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Current Property */}
            <div>
              <h2 className="mb-4 font-[family-name:var(--font-marcellus)] text-lg text-[#2A2223]">
                Current Property
              </h2>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-[#72595E]">
                  Current property address{" "}
                  <span className="font-normal text-[#AA979C]">(if selling)</span>
                </label>
                <input
                  type="text"
                  value={currentAddress}
                  onChange={(e) => setCurrentAddress(e.target.value)}
                  placeholder="123 Main St, Grand Forks, ND 58201"
                  className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h2 className="mb-4 font-[family-name:var(--font-marcellus)] text-lg text-[#2A2223]">
                Price Range
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#72595E]">$0</span>
                  <span className="font-semibold text-[#2A2223]">{formatPrice(priceMax)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={PRICE_MAX}
                  step={PRICE_STEP}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#670038]"
                />
                <div className="flex justify-between text-xs text-[#AA979C]">
                  <span>$0</span>
                  <span>$250K</span>
                  <span>$500K</span>
                  <span>$750K</span>
                  <span>$1M+</span>
                </div>
              </div>
            </div>

            {/* Property Preferences */}
            <div>
              <h2 className="mb-4 font-[family-name:var(--font-marcellus)] text-lg text-[#2A2223]">
                What are you looking for?
              </h2>

              <div className="space-y-4">
                {/* Beds */}
                <div>
                  <p className="mb-2 text-sm font-medium text-[#72595E]">
                    Bedrooms
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField
                      label="Min"
                      value={bedsMin}
                      onChange={setBedsMin}
                      options={BED_BATH_OPTIONS}
                      placeholder="Min beds"
                    />
                    <SelectField
                      label="Max"
                      value={bedsMax}
                      onChange={setBedsMax}
                      options={BED_BATH_OPTIONS}
                      placeholder="Max beds"
                    />
                  </div>
                </div>

                {/* Baths */}
                <div>
                  <p className="mb-2 text-sm font-medium text-[#72595E]">
                    Bathrooms
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField
                      label="Min"
                      value={bathsMin}
                      onChange={setBathsMin}
                      options={BED_BATH_OPTIONS}
                      placeholder="Min baths"
                    />
                    <SelectField
                      label="Max"
                      value={bathsMax}
                      onChange={setBathsMax}
                      options={BED_BATH_OPTIONS}
                      placeholder="Max baths"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#72595E]">
                    Desired Location
                  </label>
                  <input
                    type="text"
                    required
                    value={desiredLocation}
                    onChange={(e) => setDesiredLocation(e.target.value)}
                    placeholder='e.g. "Grand Forks, ND" or "Within 15 minutes of Grand Forks"'
                    className="rounded-lg border border-[#AA979C] px-3 py-2.5 text-[#2A2223] placeholder-[#AA979C] focus:border-[#670038] focus:ring-2 focus:ring-[#670038]/20 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={createLead.isPending}
              className="w-full rounded-lg bg-[#670038] px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#4a0028] focus:ring-4 focus:ring-[#670038]/30 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              {createLead.isPending ? "Submitting..." : "Submit"}
            </button>

            {createLead.isError && (
              <p className="text-center text-sm text-red-600">
                Something went wrong. Please check your information and try again.
              </p>
            )}
          </form>
        </div>
      </main>
    </>
  );
}
