"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TicketStatus = any;

export function TicketStatusSelect({ status }: { status: TicketStatus }) {
  return (
    <Select name="status" defaultValue={status}>
      <SelectTrigger className="w-full">
        <SelectValue>
          {(value) => {
            switch (value) {
              case "open": return "Open";
              case "in-progress": return "In Progress";
              case "resolved": return "Resolved";
              default: return "Select status";
            }
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Status</SelectLabel>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="in-progress">In Progress</SelectItem>
          <SelectItem value="resolved">Resolved</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}