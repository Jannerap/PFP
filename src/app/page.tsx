import Image from "next/image";

export default function Home() {
	return (
		<div className="grid gap-6">
			<section className="rounded-2xl p-6 border border-white/10 bg-black/30 backdrop-blur">
				<h1 className="text-3xl font-semibold">Ultra Flash Football Predictions</h1>
				<p className="text-sm opacity-80 mt-1">Two games. One community. Futuristic vibes.</p>
				<div className="grid sm:grid-cols-2 gap-4 mt-6">
					<div className="rounded-xl p-4 bg-gradient-to-br from-[var(--primary)]/20 to-transparent border border-white/10">
						<h2 className="text-xl font-semibold">Survivor</h2>
						<p className="text-sm opacity-80">Pick one team weekly. Win and survive. Lose and you’re out.</p>
					</div>
					<div className="rounded-xl p-4 bg-gradient-to-br from-[var(--secondary)]/20 to-transparent border border-white/10">
						<h2 className="text-xl font-semibold">10-Match Predictor</h2>
						<p className="text-sm opacity-80">Predict 10 curated matches. Points for outcome, type, and goals.</p>
					</div>
				</div>
			</section>
		</div>
	);
}
