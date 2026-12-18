"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarIcon, CaretRightIcon, HandshakeIcon } from "@phosphor-icons/react/ssr";
import { PageContainer } from "@/components/layout/PageContainer";
import { sendJson } from "@/lib/api";
import { activeCalls, firstName } from "@/lib/calls";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/time";
import { useCalls } from "@/store/callsStore";
import { useClock } from "@/store/clockStore";
import { useToast } from "@/store/toastStore";
import type { BookingRequest, UpcomingCall } from "@/types/bookings";
import { BookingLinkCard } from "./BookingLinkCard";
import { CallDrawer } from "./CallDrawer";
import { CancelCallsModal } from "./CancelCallsModal";
import { DeclineModal, type DeclineDetails } from "./DeclineModal";
import { AiAgentCard, NextCallCard } from "./NextCallCard";
import { RequestCard } from "./RequestCard";
import { RequestDrawer } from "./RequestDrawer";
import { SectionHeading } from "./parts";
import { SEED_REQUESTS } from "./seed";
import { StatCards } from "./StatCards";
import { SummaryCards } from "./SummaryCards";
import { UpcomingList } from "./UpcomingList";

/** C1 (and its C23 / C36 / C32 / C48 – C50 states): requests that need an answer, upcoming calls and the next call. */
export function BookingsLanding() {
  const requests = useCalls((state) => state.requests);
  const upcoming = useCalls((state) => state.upcoming);
  const cancelCalls = useCalls((state) => state.cancel);
  const restoreCancelled = useCalls((state) => state.restoreCancelled);
  const acceptRequest = useCalls((state) => state.accept);
  const declineRequest = useCalls((state) => state.decline);
  const undo = useCalls((state) => state.undo);
  const now = useClock((state) => state.now);
  const showToast = useToast((state) => state.show);

  const [audience, setAudience] = useState<"brands" | "fans">("fans");
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [decliningId, setDecliningId] = useState<string | null>(null);
  const [callDetails, setCallDetails] = useState<UpcomingCall | null>(null);
  const [cancelling, setCancelling] = useState<UpcomingCall[] | null>(null);

  const viewing = requests.find((request) => request.id === viewingId) ?? null;
  const declining = requests.find((request) => request.id === decliningId) ?? null;
  const calls = activeCalls(upcoming, now);
  const nextCall = calls[0] ?? null;
  // The summary tiles from the after-decline frame show up once a request has been answered.
  const showSummary = requests.length < SEED_REQUESTS.length;

  // The screen updates straight away; the change is taken back if the mock API turns it down.
  function send(change: object, takeBack?: () => void) {
    void sendJson("/api/bookings", "POST", change).then((ok) => {
      if (ok) return;
      takeBack?.();
      showToast("Couldn’t update your bookings. Please try again.");
    });
  }

  function undoAnswer(id: string) {
    undo();
    send({ action: "restore", ids: [id] });
  }

  function accept(request: BookingRequest) {
    acceptRequest(request.id);
    setViewingId(null);
    send({ action: "accept", id: request.id }, undo);
    showToast(`Request accepted · ${request.name.split(" ")[0]}’s call is booked`, {
      label: "Undo",
      onClick: () => undoAnswer(request.id),
    });
  }

  function confirmDecline(request: BookingRequest, details: DeclineDetails) {
    declineRequest(request.id);
    send({ action: "decline", id: request.id, ...details }, undo);
    setDecliningId(null);
    setViewingId(null);
    showToast(`Request declined · ${request.name.split(" ")[0]} is refunded ${formatInr(request.price)}`, {
      label: "Undo",
      onClick: () => undoAnswer(request.id),
    });
  }

  function confirmCancel(targets: UpcomingCall[]) {
    const ids = targets.map((call) => call.id);
    cancelCalls(ids);
    setCancelling(null);
    send({ action: "cancel", ids }, restoreCancelled);
    const total = formatInr(targets.reduce((sum, call) => sum + call.price, 0));
    showToast(
      targets.length === 1
        ? `Call cancelled · ${firstName(targets[0].name)} is refunded ${total}`
        : `${targets.length} calls cancelled · ${total} refunded`,
      {
        label: "Undo",
        onClick: () => {
          restoreCancelled();
          send({ action: "restore", ids });
        },
      },
    );
  }

  return (
    <PageContainer
      title="Bookings"
      subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
      actions={
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/bookings/availability"
            className="flex h-[41px] items-center gap-[9px] rounded-md border border-border-default bg-surface-raised px-[18px] text-button-md text-text-strong transition-colors hover:bg-surface-hover"
          >
            <CalendarIcon aria-hidden="true" size={16} />
            Manage availability &amp; Pricing
          </Link>
          <button
            type="button"
            onClick={() => showToast("Scheduling a brand call isn’t part of this demo")}
            className="flex h-[41px] items-center gap-[9px] rounded-md bg-button-primary px-[18px] text-button-md text-text-inverse transition-colors hover:bg-button-primary-hover"
          >
            <HandshakeIcon aria-hidden="true" size={16} />
            Schedule a brand call
          </button>
        </div>
      }
    >
      {/* C32 draws everything a little tighter than C1 once the summary tiles are showing. */}
      <div className={showSummary ? "mt-[23px]" : "mt-[31px]"}>
        <StatCards />
        <hr className="mt-[23px] border-border-subtle lg:mr-[7px]" />
      </div>

      <div className={cn("grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]", showSummary ? "mt-[25px]" : "mt-8")}>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Who is booking"
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-border-default p-1"
            >
              {(["brands", "fans"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={audience === id}
                  onClick={() => setAudience(id)}
                  className={cn(
                    "h-[34px] rounded-lg px-[19px] text-button-md capitalize transition-colors",
                    audience === id
                      ? "bg-button-primary text-text-inverse"
                      : "font-medium text-text-secondary hover:text-text-strong",
                  )}
                >
                  {id}
                </button>
              ))}
            </div>
            <Link
              href="/dashboard/bookings/past"
              className="-mr-0.5 flex h-5 items-center gap-1 rounded-sm text-body-sm-medium text-text-primary"
            >
              Past calls
              <CaretRightIcon aria-hidden="true" size={12} />
            </Link>
          </div>

          {audience === "brands" ? (
            <p className="mt-5 rounded-lg border border-border-default px-5 py-8 text-center text-body-sm text-text-secondary">
              Brand calls aren’t part of this demo. Switch to Fans to see your requests.
            </p>
          ) : (
            <>
              <div className="mt-[19px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <SectionHeading count={requests.length}>Needs your response</SectionHeading>
                <p className="text-small text-text-muted">Unanswered requests expire after 48h, or 2h before the call</p>
              </div>
              <div className="mt-[11px] flex flex-col gap-3">
                {requests.length === 0 ? (
                  <p className="rounded-lg border border-border-default px-5 py-8 text-center text-body-sm text-text-secondary">
                    You’re all caught up. New requests show up here.
                  </p>
                ) : (
                  requests.map((request) => (
                    <RequestCard
                      key={request.id}
                      request={request}
                      focused={viewingId === request.id}
                      showCheck={showSummary}
                      onView={() => setViewingId(request.id)}
                      onAccept={() => accept(request)}
                      onDecline={() => setDecliningId(request.id)}
                    />
                  ))
                )}
              </div>

              <div className={showSummary ? "mt-[18px]" : "mt-6"}>
                <SectionHeading count={calls.length}>Upcoming</SectionHeading>
                <div className="mt-[11px]">
                  <UpcomingList calls={calls} onDetails={setCallDetails} onCancel={setCancelling} />
                </div>
              </div>
            </>
          )}
          {/* On narrow screens the link card sits after the lists so it doesn't push the requests down. */}
          <BookingLinkCard className="mt-6 lg:hidden" />
        </div>

        <aside aria-label="Summary" className="order-first flex min-w-0 flex-col gap-4 lg:order-none">
          {showSummary ? (
            <SummaryCards
              fanRequests={requests.length}
              upcomingCount={calls.length}
              nextStart={nextCall?.start}
              now={now}
            />
          ) : null}
          {nextCall ? <NextCallCard call={nextCall} /> : null}
          <AiAgentCard />
          <BookingLinkCard className="hidden lg:block" />
        </aside>
      </div>

      {viewing && !declining ? (
        <RequestDrawer
          request={viewing}
          onClose={() => setViewingId(null)}
          onDecline={() => setDecliningId(viewing.id)}
          onAccept={() => accept(viewing)}
        />
      ) : null}
      {declining ? (
        <DeclineModal request={declining} onCancel={() => setDecliningId(null)} onConfirm={(details) => confirmDecline(declining, details)} />
      ) : null}
      {callDetails ? <CallDrawer call={callDetails} onClose={() => setCallDetails(null)} /> : null}
      {cancelling ? (
        <CancelCallsModal calls={cancelling} onKeep={() => setCancelling(null)} onConfirm={() => confirmCancel(cancelling)} />
      ) : null}
    </PageContainer>
  );
}
