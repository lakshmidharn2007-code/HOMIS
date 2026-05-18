import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const sample = [
  { date: "Apr 10", value: 110 },
  { date: "Apr 12", value: 118 },
  { date: "Apr 14", value: 113 },
  { date: "Apr 16", value: 120 },
  { date: "Apr 18", value: 116 }
];

export function TrendsChart({ label }: { label: string }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={sample}>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" stroke="#0f766e" strokeWidth={3} name={label} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

