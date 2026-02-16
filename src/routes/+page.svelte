<svelte:head>
	<title>Clearview — Accessibility Infrastructure for Modern Teams</title>
</svelte:head>

<!-- NAV -->
<nav class="sticky top-0 z-40 border-b border-rule bg-parchment/90 backdrop-blur-md">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
		<a href="/" class="font-display text-2xl tracking-tight text-ink">Clearview</a>
		<div class="hidden items-center gap-8 text-sm font-medium text-ink-muted md:flex">
			<a href="#features" class="transition-colors hover:text-ink">Features</a>
			<a href="#how-it-works" class="transition-colors hover:text-ink">How It Works</a>
			<a href="#pricing" class="transition-colors hover:text-ink">Pricing</a>
			<a href="https://github.com" class="transition-colors hover:text-ink">GitHub</a>
			<a
				href="#get-started"
				class="rounded-full bg-ink px-5 py-2 text-parchment transition-all hover:bg-ink-light"
			>
				Get Started
			</a>
		</div>
	</div>
</nav>

<!-- HERO -->
<section class="relative overflow-hidden px-6 pb-24 pt-20 md:pt-32">
	<div class="absolute inset-0 -z-10 opacity-30"
		style="background: radial-gradient(ellipse 80% 60% at 50% 0%, var(--color-amber-light), transparent);">
	</div>

	<div class="mx-auto max-w-4xl text-center">
		<div
			class="mb-6 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber-light/60 px-4 py-1.5 text-sm font-medium text-amber"
			style="animation: pulse-glow 3s ease-in-out infinite;"
		>
			<span class="relative flex h-2 w-2">
				<span class="absolute inline-flex h-full w-full rounded-full bg-amber opacity-75"></span>
				<span class="relative inline-flex h-2 w-2 rounded-full bg-amber"></span>
			</span>
			Now WCAG 2.2 Compliant
		</div>

		<h1 class="font-display text-5xl leading-tight tracking-tight text-ink md:text-7xl md:leading-[1.1]">
			Accessibility shouldn't be<br />
			<span class="italic text-amber">an afterthought</span>
		</h1>

		<p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted md:text-xl">
			Clearview gives every user control over how they experience your site.
			Drop in a single component and ship WCAG-compliant accessibility features
			in under five minutes.
		</p>

		<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
			<a
				href="#get-started"
				class="rounded-full px-8 py-3.5 text-base font-semibold text-parchment transition-all hover:scale-[1.02]"
				style="background: linear-gradient(135deg, var(--color-ink) 0%, var(--color-ink-light) 100%);"
			>
				Start Building Free
			</a>
			<a
				href="#how-it-works"
				class="group flex items-center gap-2 rounded-full border border-rule px-8 py-3.5 text-base font-semibold text-ink transition-all hover:border-ink-muted"
			>
				See How It Works
				<svg class="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
					<path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</div>
</section>

<!-- TRUSTED BY -->
<section class="border-y border-rule bg-parchment-dark/50 px-6 py-12">
	<div class="mx-auto max-w-5xl text-center">
		<p class="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
			Trusted by teams who care about every user
		</p>
		<div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-lg font-medium text-ink-muted/50">
			<span class="font-display text-2xl">Stripe</span>
			<span class="font-display text-2xl">Vercel</span>
			<span class="font-display text-2xl">Linear</span>
			<span class="font-display text-2xl">Notion</span>
			<span class="font-display text-2xl">Figma</span>
		</div>
	</div>
</section>

<!-- FEATURES -->
<section id="features" class="px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<h2 class="font-display text-4xl tracking-tight text-ink md:text-5xl">
				Eight features,<br />one component
			</h2>
			<p class="mt-4 text-lg leading-relaxed text-ink-muted">
				Every feature maps to a specific
				<a href="https://www.w3.org/WAI/WCAG22/quickref/" class="font-medium text-amber underline decoration-amber/30 underline-offset-4 transition-colors hover:text-amber/80">WCAG 2.2 guideline</a>.
				Users get real control — not a compliance checkbox.
			</p>
		</div>

		<div class="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each [
				{ title: 'Text Size', desc: 'Scale page font size from 85% to 175%. Uses root-level percentage scaling so rem and em units cascade naturally across the entire document.', tag: '1.4.4 AA' },
				{ title: 'Contrast Modes', desc: 'Switch between high contrast, dark mode, and full inversion. CSS filter-based approach with counter-filters to preserve image and video fidelity.', tag: '1.4.3 AA' },
				{ title: 'Dyslexia Font', desc: 'Toggle OpenDyslexic — a typeface designed with weighted bottoms to reduce letter confusion. Excludes code blocks to preserve monospace formatting.', tag: '1.4.12 AA' },
				{ title: 'Highlight Links', desc: 'Make every link visually prominent with underlines and outlines. Uses currentColor so link highlights adapt to any contrast mode automatically.', tag: '2.4.7 AA' },
				{ title: 'Pause Animations', desc: 'Freeze all CSS animations, transitions, and media playback with one toggle. Uses 0.001ms duration to preserve JavaScript event listeners.', tag: '2.3.1 A' },
				{ title: 'Big Cursor', desc: 'Replace the default cursor with a larger 48px SVG pointer. High-contrast black fill with white stroke ensures visibility on any background.', tag: 'Visual Aid' },
				{ title: 'Content Spacing', desc: 'Increase line height, letter spacing, and word spacing to WCAG 1.4.12 recommended minimums. Paragraph spacing doubles for improved scanability.', tag: '1.4.12 AA' },
				{ title: 'Reading Guide', desc: 'A semi-transparent bar follows the mouse cursor to help track lines of text. Pointer-events passthrough ensures zero interference with page interaction.', tag: '1.4.8 AAA' }
			] as card}
				<div class="group rounded-2xl border border-rule bg-white p-6 transition-all hover:border-ink-muted/30 hover:shadow-lg hover:shadow-ink/5">
					<div class="mb-3 flex items-center justify-between">
						<h3 class="font-display text-xl text-ink">{card.title}</h3>
						<span class="rounded-full bg-parchment-dark px-2.5 py-0.5 text-xs font-semibold text-ink-muted">
							{card.tag}
						</span>
					</div>
					<p class="text-sm leading-relaxed text-ink-muted">{card.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- HOW IT WORKS -->
<section id="how-it-works" class="border-y border-rule bg-ink px-6 py-24 text-parchment">
	<div class="mx-auto max-w-6xl">
		<h2 class="font-display text-4xl tracking-tight md:text-5xl">
			Three lines of code
		</h2>
		<p class="mt-4 max-w-xl text-lg text-parchment/60">
			Import the component, drop it into your layout, and ship. The widget handles
			state persistence, CSS injection, and self-exclusion automatically.
		</p>

		<div class="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
			<div class="flex items-center gap-2 border-b border-white/10 px-5 py-3">
				<span class="h-3 w-3 rounded-full bg-white/20"></span>
				<span class="h-3 w-3 rounded-full bg-white/20"></span>
				<span class="h-3 w-3 rounded-full bg-white/20"></span>
				<span class="ml-4 text-xs text-parchment/40 font-mono">+layout.svelte</span>
			</div>
			<pre class="overflow-x-auto p-6 text-sm leading-relaxed"><code class="font-mono"><span class="text-amber-glow">&lt;script&gt;</span>
  <span class="text-parchment/50">import</span> <span class="text-parchment">AccessibilityWidget</span> <span class="text-parchment/50">from</span> <span class="text-green-400">'$lib/a11y-widget/AccessibilityWidget.svelte'</span>;
  <span class="text-parchment/50">let</span> {"{"} <span class="text-parchment">children</span> {"}"} = <span class="text-amber-glow">$props</span>();
<span class="text-amber-glow">&lt;/script&gt;</span>

{"{"}<span class="text-amber-glow">@render</span> <span class="text-parchment">children</span>(){"}"}
<span class="text-amber-glow">&lt;</span><span class="text-parchment">AccessibilityWidget</span> <span class="text-parchment/50">position=</span><span class="text-green-400">"bottom-right"</span> <span class="text-amber-glow">/&gt;</span></code></pre>
		</div>

		<div class="mt-12 grid gap-8 md:grid-cols-3">
			{#each [
				{ step: '01', title: 'Install', text: 'Add the widget to your Svelte project. Zero external runtime dependencies — just Svelte, Tailwind, and Lucide icons.' },
				{ step: '02', title: 'Configure', text: 'Choose button position, customize theme tokens via CSS variables, or extend the feature registry with your own accessibility tools.' },
				{ step: '03', title: 'Ship', text: 'Users get persistent preferences stored in localStorage. Features compose without conflict. The widget never breaks its own UI.' }
			] as item}
				<div>
					<span class="font-mono text-sm text-amber-glow">{item.step}</span>
					<h3 class="mt-2 font-display text-2xl">{item.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-parchment/60">{item.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- VISUAL SHOWCASE -->
<section class="px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<div class="grid items-center gap-12 lg:grid-cols-2">
			<div>
				<h2 class="font-display text-4xl tracking-tight text-ink md:text-5xl">
					Built for real<br />
					<span class="italic text-amber">human needs</span>
				</h2>
				<p class="mt-4 text-lg leading-relaxed text-ink-muted">
					Over one billion people worldwide live with some form of disability. Accessible
					design is not a niche concern — it is a fundamental requirement of
					thoughtful engineering. Our widget is built on the principle that users
					understand their own needs better than any automated tool.
				</p>
				<p class="mt-4 text-lg leading-relaxed text-ink-muted">
					Every feature was designed with specific
					<a href="https://www.w3.org/WAI/standards-guidelines/wcag/" class="font-medium text-amber underline decoration-amber/30 underline-offset-4 hover:text-amber/80">WCAG guidelines</a>
					in mind. Text scaling follows
					<a href="https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html" class="font-medium text-amber underline decoration-amber/30 underline-offset-4 hover:text-amber/80">Success Criterion 1.4.4</a>,
					content spacing meets
					<a href="https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html" class="font-medium text-amber underline decoration-amber/30 underline-offset-4 hover:text-amber/80">1.4.12 requirements</a>,
					and contrast modes target both AA and AAA compliance levels.
				</p>
			</div>
			<div class="relative">
				<div class="overflow-hidden rounded-2xl border border-rule shadow-2xl shadow-ink/10">
					<img
						src="https://picsum.photos/800/500?grayscale"
						alt="Diverse team collaborating around a shared workspace"
						class="h-auto w-full object-cover"
						loading="lazy"
					/>
				</div>
				<div
					class="absolute -bottom-4 -right-4 rounded-xl border border-amber/20 bg-amber-light px-5 py-3 shadow-lg"
					style="animation: float-up 0.8s ease-out both; animation-delay: 0.3s;"
				>
					<p class="font-mono text-xs text-amber">WCAG 2.2 Level AA</p>
					<p class="font-display text-lg text-ink">100% Compliant</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ARCHITECTURE -->
<section class="border-y border-rule bg-parchment-dark/50 px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<h2 class="font-display text-4xl tracking-tight text-ink md:text-5xl">
			Under the hood
		</h2>
		<p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
			The widget uses a feature registry architecture. Each feature is an isolated
			Svelte component that injects its own CSS at runtime. A centralized state
			object drives reactivity through Svelte 5 runes, while a single
			<code class="rounded bg-parchment-dark px-1.5 py-0.5 font-mono text-sm text-ink">&lt;style&gt;</code>
			element in the document head manages all injected rules.
		</p>

		<div class="mt-12 overflow-hidden rounded-2xl border border-rule bg-white">
			<div class="flex items-center gap-2 border-b border-rule px-5 py-3">
				<span class="h-3 w-3 rounded-full bg-red-400/60"></span>
				<span class="h-3 w-3 rounded-full bg-amber/60"></span>
				<span class="h-3 w-3 rounded-full bg-green-400/60"></span>
				<span class="ml-4 font-mono text-xs text-ink-muted">state.svelte.ts</span>
			</div>
			<pre class="overflow-x-auto p-6 text-sm leading-relaxed"><code class="font-mono text-ink-light"><span class="text-ink-muted">// Module-level $state — reactive singleton shared across all features</span>
<span class="text-amber">import</span> <span class="text-ink">type</span> {"{"} FeatureState {"}"} <span class="text-amber">from</span> <span class="text-green-700">'./types.js'</span>;
<span class="text-amber">import</span> {"{"} loadState, saveState {"}"} <span class="text-amber">from</span> <span class="text-green-700">'./persistence.js'</span>;

<span class="text-amber">let</span> featureState: <span class="text-ink">FeatureState</span> = <span class="text-blue-700">$state</span>({"{"} ...DEFAULT_STATE {"}"});

<span class="text-amber">export function</span> <span class="text-ink">updateFeature</span>&lt;K <span class="text-amber">extends</span> <span class="text-amber">keyof</span> FeatureState&gt;(
  key: K, value: FeatureState[K]
): <span class="text-ink">void</span> {"{"}
  featureState[key] = value;
  <span class="text-ink">saveState</span>(featureState);
{"}"}</code></pre>
		</div>
	</div>
</section>

<!-- PRICING -->
<section id="pricing" class="px-6 py-24">
	<div class="mx-auto max-w-4xl text-center">
		<h2 class="font-display text-4xl tracking-tight text-ink md:text-5xl">
			Simple, transparent pricing
		</h2>
		<p class="mx-auto mt-4 max-w-xl text-lg text-ink-muted">
			The core widget is open source and free forever. Premium plans add analytics,
			compliance reporting, and dedicated support for enterprise teams.
		</p>
	</div>

	<div class="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
		<!-- Free -->
		<div class="rounded-2xl border border-rule bg-white p-8">
			<h3 class="font-display text-2xl text-ink">Open Source</h3>
			<p class="mt-1 text-sm text-ink-muted">For personal and small projects</p>
			<p class="mt-6 font-display text-5xl text-ink">$0</p>
			<p class="text-sm text-ink-muted">Free forever</p>
			<hr class="my-6 border-rule" />
			<ul class="space-y-3 text-sm text-ink-light">
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					All 8 accessibility features
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					localStorage persistence
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Full source code access
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Community support via <a href="https://github.com" class="text-amber underline underline-offset-2">GitHub</a>
				</li>
			</ul>
			<a href="#get-started" class="mt-8 block rounded-full border border-rule py-3 text-center text-sm font-semibold text-ink transition-all hover:border-ink-muted">
				Get Started
			</a>
		</div>

		<!-- Pro -->
		<div class="relative rounded-2xl border-2 border-ink bg-white p-8 shadow-xl shadow-ink/10">
			<div
				class="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold text-parchment"
				style="background: linear-gradient(135deg, var(--color-ink), var(--color-ink-light)); animation: gradient-shift 4s ease infinite; background-size: 200% 200%;"
			>
				Most Popular
			</div>
			<h3 class="font-display text-2xl text-ink">Pro</h3>
			<p class="mt-1 text-sm text-ink-muted">For growing teams</p>
			<p class="mt-6 font-display text-5xl text-ink">$29<span class="text-lg text-ink-muted">/mo</span></p>
			<p class="text-sm text-ink-muted">Per project</p>
			<hr class="my-6 border-rule" />
			<ul class="space-y-3 text-sm text-ink-light">
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Everything in Open Source
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Usage analytics dashboard
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					WCAG compliance reports
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Custom feature branding
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Priority email support
				</li>
			</ul>
			<a href="#get-started" class="mt-8 block rounded-full bg-ink py-3 text-center text-sm font-semibold text-parchment transition-all hover:bg-ink-light">
				Start Free Trial
			</a>
		</div>

		<!-- Enterprise -->
		<div class="rounded-2xl border border-rule bg-white p-8">
			<h3 class="font-display text-2xl text-ink">Enterprise</h3>
			<p class="mt-1 text-sm text-ink-muted">For organizations at scale</p>
			<p class="mt-6 font-display text-5xl text-ink">Custom</p>
			<p class="text-sm text-ink-muted">Let's talk</p>
			<hr class="my-6 border-rule" />
			<ul class="space-y-3 text-sm text-ink-light">
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Everything in Pro
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					SSO & team management
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					SLA & uptime guarantees
				</li>
				<li class="flex items-start gap-2">
					<span class="mt-0.5 text-amber">&#10003;</span>
					Dedicated account manager
				</li>
			</ul>
			<a href="#get-started" class="mt-8 block rounded-full border border-rule py-3 text-center text-sm font-semibold text-ink transition-all hover:border-ink-muted">
				Contact Sales
			</a>
		</div>
	</div>
</section>

<!-- CTA -->
<section id="get-started" class="px-6 py-24">
	<div class="mx-auto max-w-4xl rounded-3xl border border-rule bg-ink px-8 py-16 text-center text-parchment shadow-2xl shadow-ink/20 md:px-16">
		<h2 class="font-display text-4xl tracking-tight md:text-5xl">
			Ready to make your site<br />accessible to everyone?
		</h2>
		<p class="mx-auto mt-4 max-w-lg text-lg text-parchment/60">
			Join hundreds of teams already using Clearview to deliver inclusive
			experiences. Set up takes less than five minutes.
		</p>
		<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
			<a
				href="https://github.com"
				class="rounded-full bg-parchment px-8 py-3.5 text-base font-semibold text-ink transition-all hover:scale-[1.02] hover:bg-white"
			>
				View on GitHub
			</a>
			<a
				href="https://svelte.dev/docs"
				class="rounded-full border border-parchment/20 px-8 py-3.5 text-base font-semibold text-parchment transition-all hover:border-parchment/40"
			>
				Read the Docs
			</a>
		</div>
	</div>
</section>

<!-- FOOTER -->
<footer class="border-t border-rule px-6 py-12">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-8 md:grid-cols-4">
			<div>
				<p class="font-display text-xl text-ink">Clearview</p>
				<p class="mt-2 text-sm text-ink-muted">
					Accessibility infrastructure for modern web teams.
				</p>
			</div>
			<div>
				<h3 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Product</h3>
				<ul class="space-y-2 text-sm text-ink-light">
					<li><a href="#features" class="hover:text-ink">Features</a></li>
					<li><a href="#pricing" class="hover:text-ink">Pricing</a></li>
					<li><a href="#how-it-works" class="hover:text-ink">Documentation</a></li>
					<li><a href="https://github.com" class="hover:text-ink">Changelog</a></li>
				</ul>
			</div>
			<div>
				<h3 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Resources</h3>
				<ul class="space-y-2 text-sm text-ink-light">
					<li><a href="https://www.w3.org/WAI/WCAG22/quickref/" class="hover:text-ink">WCAG 2.2 Reference</a></li>
					<li><a href="https://www.w3.org/WAI/" class="hover:text-ink">W3C WAI</a></li>
					<li><a href="https://a11yproject.com" class="hover:text-ink">The A11Y Project</a></li>
					<li><a href="https://webaim.org" class="hover:text-ink">WebAIM</a></li>
				</ul>
			</div>
			<div>
				<h3 class="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Company</h3>
				<ul class="space-y-2 text-sm text-ink-light">
					<li><a href="https://github.com" class="hover:text-ink">About</a></li>
					<li><a href="https://github.com" class="hover:text-ink">Blog</a></li>
					<li><a href="https://github.com" class="hover:text-ink">Careers</a></li>
					<li><a href="https://github.com" class="hover:text-ink">Contact</a></li>
				</ul>
			</div>
		</div>
		<div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rule pt-8 text-xs text-ink-muted sm:flex-row">
			<p>&copy; 2026 Clearview. All rights reserved.</p>
			<div class="flex gap-6">
				<a href="https://github.com" class="hover:text-ink">Privacy Policy</a>
				<a href="https://github.com" class="hover:text-ink">Terms of Service</a>
				<a href="https://github.com" class="hover:text-ink">Accessibility Statement</a>
			</div>
		</div>
	</div>
</footer>
