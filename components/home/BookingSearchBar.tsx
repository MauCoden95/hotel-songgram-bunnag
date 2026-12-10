"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/layout/HeaderIcons";
import { CalendarIcon, ChevronsUpDownIcon, UsersIcon } from "./HeroIcons";

const ROOM_TYPES = [
  "Oceanfront Villa",
  "Beachfront Pool Villa",
  "Cliffside Horizon Suite",
  "Royal Andaman Pavilion",
] as const;

type RoomType = (typeof ROOM_TYPES)[number];

type AvailabilitySummary = {
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  roomType: RoomType;
};

const DEFAULT_CHECK_IN = "2027-03-12";
const DEFAULT_CHECK_OUT = "2027-03-18";

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function parseIsoDateUtc(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, monthIndex, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== monthIndex ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

function addDaysIso(isoDate: string, days: number): string {
  const parsed = parseIsoDateUtc(isoDate);
  if (!parsed) return isoDate;

  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDateUtc(checkIn);
  const end = parseIsoDateUtc(checkOut);
  if (!start || !end) return 0;

  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

function formatDisplayDate(isoDate: string): string {
  const parsed = parseIsoDateUtc(isoDate);
  if (!parsed) return isoDate;

  const day = parsed.getUTCDate();
  const month = MONTHS_SHORT[parsed.getUTCMonth()] ?? "";
  const year = parsed.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export function BookingSearchBar() {
  const checkInId = useId();
  const checkOutId = useId();
  const guestsLabelId = useId();
  const roomTypeId = useId();

  const [checkIn, setCheckIn] = useState(DEFAULT_CHECK_IN);
  const [checkOut, setCheckOut] = useState(DEFAULT_CHECK_OUT);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomType, setRoomType] = useState<RoomType>(ROOM_TYPES[0]);

  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [summary, setSummary] = useState<AvailabilitySummary | null>(null);

  const guestsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isGuestsOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        guestsContainerRef.current &&
        !guestsContainerRef.current.contains(event.target as Node)
      ) {
        setIsGuestsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsGuestsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isGuestsOpen]);

  function handleCheckInChange(nextCheckIn: string) {
    setCheckIn(nextCheckIn);
    setErrorMessage(null);
    setSummary(null);

    if (nextCheckIn && checkOut && calculateNights(nextCheckIn, checkOut) <= 0) {
      setCheckOut(addDaysIso(nextCheckIn, 1));
    }
  }

  function handleCheckOutChange(nextCheckOut: string) {
    setCheckOut(nextCheckOut);
    setErrorMessage(null);
    setSummary(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsGuestsOpen(false);

    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      setSummary(null);
      setErrorMessage("Check-out date must be at least one night after check-in.");
      return;
    }

    setErrorMessage(null);
    setSummary({
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      roomType,
    });
  }

  const guestsText = `${adults} ${adults === 1 ? "Adult" : "Adults"}, ${children} ${
    children === 1 ? "Child" : "Children"
  }`;

  const minCheckOut = checkIn ? addDaysIso(checkIn, 1) : undefined;

  return (
    <div className="relative z-20 mx-auto -mt-10 w-full max-w-[1060px] px-4 sm:-mt-12 sm:px-6">
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_20px_50px_-14px_rgba(15,35,60,0.2)] sm:p-5 lg:px-6 lg:py-5">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.05fr_1.35fr_1.15fr_auto] lg:items-end lg:gap-4"
        >
          {/* Check-in */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={checkInId}
              className="text-[10.5px] font-semibold tracking-[0.1em] text-[#4c6078] uppercase"
            >
              CHECK-IN
            </label>
            <div className="flex h-11 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 transition-colors focus-within:border-[#1f5589] focus-within:ring-1 focus-within:ring-[#1f5589]">
              <CalendarIcon className="size-4 shrink-0 text-[#4c6078]" />
              <input
                id={checkInId}
                type="date"
                value={checkIn}
                onChange={(event) => handleCheckInChange(event.target.value)}
                required
                className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[#152c4b] focus:outline-none"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={checkOutId}
              className="text-[10.5px] font-semibold tracking-[0.1em] text-[#4c6078] uppercase"
            >
              CHECK-OUT
            </label>
            <div className="flex h-11 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 transition-colors focus-within:border-[#1f5589] focus-within:ring-1 focus-within:ring-[#1f5589]">
              <CalendarIcon className="size-4 shrink-0 text-[#4c6078]" />
              <input
                id={checkOutId}
                type="date"
                value={checkOut}
                min={minCheckOut}
                onChange={(event) => handleCheckOutChange(event.target.value)}
                required
                className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[#152c4b] focus:outline-none"
              />
            </div>
          </div>

          {/* Guests */}
          <div ref={guestsContainerRef} className="relative flex flex-col gap-1.5">
            <span
              id={guestsLabelId}
              className="text-[10.5px] font-semibold tracking-[0.1em] text-[#4c6078] uppercase"
            >
              GUESTS
            </span>
            <button
              type="button"
              aria-labelledby={guestsLabelId}
              aria-expanded={isGuestsOpen}
              aria-haspopup="dialog"
              onClick={() => setIsGuestsOpen((prev) => !prev)}
              className="flex h-11 w-full items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 text-left text-[13px] font-medium text-[#152c4b] transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <UsersIcon className="size-4 shrink-0 text-[#4c6078]" />
                <span className="truncate">{guestsText}</span>
              </span>
              <ChevronsUpDownIcon className="size-3.5 shrink-0 text-[#5b6d82]" />
            </button>

            {isGuestsOpen && (
              <div
                role="dialog"
                aria-label="Select number of guests"
                className="absolute left-0 top-full z-30 mt-2 w-full min-w-[240px] rounded-lg border border-slate-200 bg-white p-3.5 shadow-xl ring-1 ring-black/5"
              >
                <div className="flex items-center justify-between py-1.5">
                  <div>
                    <p className="text-xs font-semibold text-[#152c4b]">Adults</p>
                    <p className="text-[11px] text-slate-500">Ages 13+</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAdults((prev) => Math.max(1, prev - 1));
                        setSummary(null);
                      }}
                      disabled={adults <= 1}
                      aria-label="Decrease adults"
                      className="inline-flex size-7 items-center justify-center rounded-full border border-slate-200 text-sm font-medium text-[#152c4b] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
                    >
                      &minus;
                    </button>
                    <span className="w-4 text-center text-xs font-semibold tabular-nums text-[#152c4b]">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAdults((prev) => Math.min(8, prev + 1));
                        setSummary(null);
                      }}
                      disabled={adults >= 8}
                      aria-label="Increase adults"
                      className="inline-flex size-7 items-center justify-center rounded-full border border-slate-200 text-sm font-medium text-[#152c4b] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <div>
                    <p className="text-xs font-semibold text-[#152c4b]">Children</p>
                    <p className="text-[11px] text-slate-500">Ages 0&ndash;12</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setChildren((prev) => Math.max(0, prev - 1));
                        setSummary(null);
                      }}
                      disabled={children <= 0}
                      aria-label="Decrease children"
                      className="inline-flex size-7 items-center justify-center rounded-full border border-slate-200 text-sm font-medium text-[#152c4b] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
                    >
                      &minus;
                    </button>
                    <span className="w-4 text-center text-xs font-semibold tabular-nums text-[#152c4b]">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setChildren((prev) => Math.min(6, prev + 1));
                        setSummary(null);
                      }}
                      disabled={children >= 6}
                      aria-label="Increase children"
                      className="inline-flex size-7 items-center justify-center rounded-full border border-slate-200 text-sm font-medium text-[#152c4b] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Room Type */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={roomTypeId}
              className="text-[10.5px] font-semibold tracking-[0.1em] text-[#4c6078] uppercase"
            >
              ROOM TYPE
            </label>
            <div className="relative">
              <select
                id={roomTypeId}
                value={roomType}
                onChange={(event) => {
                  const selected = ROOM_TYPES.find(
                    (type) => type === event.target.value
                  );
                  if (selected) {
                    setRoomType(selected);
                    setSummary(null);
                  }
                }}
                className="h-11 w-full appearance-none rounded-md border border-slate-200 bg-white pl-3 pr-9 text-[13px] font-medium text-[#152c4b] transition-colors hover:border-slate-300 focus:border-[#1f5589] focus:outline-none focus:ring-1 focus:ring-[#1f5589]"
              >
                {ROOM_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-[#5b6d82]" />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#123d66] px-6 text-[11.5px] font-semibold tracking-[0.11em] text-white uppercase shadow-sm transition-colors hover:bg-[#0d2f50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589] sm:col-span-2 lg:col-span-1 lg:w-auto"
          >
            CHECK AVAILABILITY
          </button>
        </form>

        {errorMessage && (
          <p
            role="alert"
            className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {errorMessage}
          </p>
        )}

        {summary && (
          <div
            aria-live="polite"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/90 px-4 py-3 sm:flex-row sm:items-center"
          >
            <div className="text-xs leading-relaxed text-[#152c4b]">
              <span className="font-semibold text-[#1868a8]">
                {summary.roomType}
              </span>{" "}
              available for{" "}
              <span className="font-semibold">
                {summary.nights} {summary.nights === 1 ? "night" : "nights"}
              </span>{" "}
              ({formatDisplayDate(summary.checkIn)} &ndash;{" "}
              {formatDisplayDate(summary.checkOut)}) &bull; {summary.adults}{" "}
              {summary.adults === 1 ? "Adult" : "Adults"}
              {summary.children > 0
                ? `, ${summary.children} ${
                    summary.children === 1 ? "Child" : "Children"
                  }`
                : ""}
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <Link
                href="/accommodation"
                className="inline-flex items-center justify-center rounded-md bg-[#1868a8] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#13558a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
              >
                VIEW VILLAS
              </Link>
              <button
                type="button"
                onClick={() => setSummary(null)}
                className="text-xs font-medium text-[#4c6078] underline-offset-2 hover:text-[#152c4b] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
