"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import {
  CheckboxInput,
  DatePickerInput,
  PasswordInput,
  RadioGroupInput,
  SearchInput,
  SelectInput,
  SwitchInput,
  TextInput,
} from "@/components/ui";
import { ShowcaseSection } from "../ShowcaseSection";

const organizationOptions = [
  { label: "Event organizer", value: "organizer" },
  { label: "School", value: "school" },
  { label: "Church", value: "church" },
  { label: "Amusement park", value: "park" },
];

const accessOptions = [
  { label: "All staff", value: "all" },
  { label: "Managers only", value: "managers" },
  { label: "Custom", value: "custom" },
];

export function InputsSection() {
  const [text, setText] = useState("Main entrance");
  const [search, setSearch] = useState("");
  const [organization, setOrganization] = useState("school");
  const [access, setAccess] = useState("managers");
  const [notifications, setNotifications] = useState(true);
  const [terms, setTerms] = useState(false);
  const [date, setDate] = useState<dayjs.Dayjs | null>(dayjs("2026-11-19"));

  return (
    <ShowcaseSection
      title="Inputs"
      description="Labelled controls with validation space, references, and clear states."
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2.5,
        }}
      >
        <TextInput
          label="Gate name"
          value={text}
          onChange={(event) => setText(event.target.value)}
          helperText="Used on signage and reports."
        />
        <PasswordInput label="Temporary PIN" defaultValue="demo-password" />
        <SearchInput
          label="Search attendees"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onClear={() => setSearch("")}
        />
        <SelectInput
          label="Organization type"
          options={organizationOptions}
          value={organization}
          onChange={setOrganization}
        />
        <CheckboxInput
          label="I confirm the pickup details are correct"
          checked={terms}
          onChange={setTerms}
        />
        <RadioGroupInput
          name="access-level"
          label="Access level"
          options={accessOptions}
          value={access}
          onChange={setAccess}
          row
        />
        <SwitchInput
          label="Email notifications"
          checked={notifications}
          onChange={setNotifications}
          helperText={
            notifications ? "Notifications are enabled." : "Notifications are paused."
          }
        />
        <DatePickerInput
          label="Event date"
          value={date}
          onChange={setDate}
        />
      </Box>
    </ShowcaseSection>
  );
}
