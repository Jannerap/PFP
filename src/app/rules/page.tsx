export default function RulesPage() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-semibold">Rules</h1>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Survivor (Last Man Standing)</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Each week select one team you have not picked before.</li>
          <li>If your team wins, you continue to the next week.</li>
          <li>If they draw or lose, you are out of Survivor but can play the Predictor.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">10-Match Predictor</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Each week has 10 curated English football matches.</li>
          <li>Selections lock Tuesday 10:00 am UK time.</li>
          <li>Scoring defaults: 5 points exact outcome, 3 points correct type, 1 point correct team goals.</li>
          <li>Administrator may change scoring rules.</li>
        </ul>
      </section>
    </div>
  );
}


