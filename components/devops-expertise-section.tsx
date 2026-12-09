"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Box, Workflow, Cloud, ShieldCheck, ArrowRight } from "lucide-react"

const devopsPillars = [
  {
    title: "Containers & Image Hygiene",
    icon: Box,
    description:
      "Multi-stage Docker builds with minimal base images, non-root execution, deterministic lockfiles, and container healthchecks for predictable local-to-prod parity.",
    details: ["Multi-Stage Builds", "Non-Root Users", "Docker Compose", "Layer Caching"],
    spec: "FROM node:20-alpine AS runner",
    bgGlow: "rgba(14, 165, 233, 0.14)",
  },
  {
    title: "Kubernetes & Event Scaling",
    icon: Workflow,
    description:
      "Stateless worker deployments backed by Redis Streams and KEDA ScaledObjects so consumer pods scale horizontally on queue lag instead of guessing CPU thresholds.",
    details: ["Kubernetes", "KEDA Autoscaling", "Redis Streams", "Graceful Shutdown"],
    spec: "PendingEntriesCount > lagThreshold",
    bgGlow: "rgba(168, 85, 247, 0.14)",
  },
  {
    title: "Cloud & Edge Delivery",
    icon: Cloud,
    description:
      "Pragmatic hosting topologies matching workload shape — static/edge frontends on Cloudflare Pages & Vercel paired with containerized APIs on Render and AWS.",
    details: ["AWS (EC2, S3, IAM)", "Cloudflare Pages", "Vercel", "Reverse Proxies"],
    spec: "edge frontend -> api -> stateful db",
    bgGlow: "rgba(34, 197, 94, 0.14)",
  },
  {
    title: "Reliability & Guardrails",
    icon: ShieldCheck,
    description:
      "Health endpoints, schema-validated boundaries, deterministic rules ahead of probabilistic models, and strict environment-config separation across deployments.",
    details: ["Health Probes", "Rate & Retry Bounds", "Env Isolation", "Audit Trails"],
    spec: "GET /api/health -> 200 OK",
    bgGlow: "rgba(234, 179, 8, 0.14)",
  },
]

const pipelineStages = [
  {
    id: "verify",
    step: "01",
    label: "Verify",
    summary: "TypeScript strict checks, schema validation, and deterministic rule tests before any artifact is built.",
    snippet: "pnpm lint && tsc --noEmit",
  },
  {
    id: "package",
    step: "02",
    label: "Package",
    summary: "Multi-stage Dockerfiles strip dev dependencies and ship minimal runtime images with explicit HEALTHCHECK probes.",
    snippet: "docker build --target runner -t app:sha .",
  },
  {
    id: "deploy",
    step: "03",
    label: "Deploy & Scale",
    summary: "Edge assets roll out globally while Kubernetes + KEDA scale queue consumers dynamically from Redis Stream lag.",
    snippet: "kubectl apply -f k8s/keda-scaledobject.yaml",
  },
  {
    id: "observe",
    step: "04",
    label: "Probe & Audit",
    summary: "Liveness/readiness checks verify dependencies, and every automated decision records why a rule or tool fired.",
    snippet: "curl -sf https://app/api/health",
  },
]

export function DevOpsExpertiseSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.3)
  const [activeStage, setActiveStage] = useState<string>(pipelineStages[0].id)

  const currentStage = pipelineStages.find((s) => s.id === activeStage) ?? pipelineStages[0]

  return (
    <section id="devops-expertise" className="py-20 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-14 transition-all duration-1000 ${
            titleVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 font-mono text-xs text-primary mb-4">
            <span>infrastructure &amp; delivery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Cloud &amp; DevOps Architecture</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Shipping software cleanly with reproducible containers, queue-driven autoscaling, and pragmatic cloud infrastructure
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {devopsPillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>

        {/* Interactive Delivery Pipeline */}
        <Card className="max-w-5xl mx-auto border border-border/70 bg-card/50 backdrop-blur-md">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="text-lg font-semibold">How My Projects Ship</h3>
                <p className="text-xs text-muted-foreground">
                  Inspect each stage of the build, containerization, and runtime loop
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                stage {currentStage.step} / 04
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {pipelineStages.map((stage, idx) => {
                const isActive = stage.id === activeStage
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(stage.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border/60 bg-background/40 hover:border-primary/40 hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs mb-1">
                      <span className={isActive ? "text-primary font-semibold" : "text-muted-foreground"}>
                        {stage.step}
                      </span>
                      {idx < pipelineStages.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/50 hidden md:inline" />
                      )}
                    </div>
                    <div className="font-semibold text-sm">{stage.label}</div>
                  </button>
                )
              })}
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/40 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{currentStage.summary}</p>
              <code className="font-mono text-xs px-3 py-2 rounded-lg bg-background/80 border border-border/70 text-primary shrink-0 overflow-x-auto">
                $ {currentStage.snippet}
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function PillarCard({ pillar, index }: { pillar: (typeof devopsPillars)[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const Icon = pillar.icon

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible ? "animate-scale-in" : "opacity-0 scale-95"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Card
        className="h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden border border-border bg-card/40 backdrop-blur-md"
        style={{
          boxShadow: `inset 0 0 12px 1px ${pillar.bgGlow}`,
        }}
      >
        <CardContent className="p-6 flex flex-col h-full justify-between">
          <div>
            <div className="p-3 w-fit rounded-lg bg-muted group-hover:bg-primary/10 transition-colors mb-5">
              <Icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>

            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {pillar.title}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              {pillar.description}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-border/60">
            <div className="font-mono text-[11px] text-muted-foreground bg-background/60 border border-border/50 rounded-md px-2.5 py-1.5 truncate">
              {pillar.spec}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {pillar.details.map((detail) => (
                <Badge
                  key={detail}
                  variant="outline"
                  className="text-[10px] py-0.5 px-2 bg-background/50 hover:bg-primary/10 transition-colors"
                >
                  {detail}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

