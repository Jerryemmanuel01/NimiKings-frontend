"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HardHat,
  Hammer,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  RefreshCw,
  ArrowRight,
  ExternalLink,
  MapPin,
  User,
  Camera,
  X,
  ChevronRight,
  Layers,
  Activity,
  FileCheck2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useCustomerConstruction,
  ConstructionStatusFilter,
} from "@/hooks/useCustomerConstruction";
import { ProjectStatusType } from "@/types/customer";

export default function CustomerConstructionPage() {
  const {
    projects,
    rawProjectsCount,
    stats,
    isLoading,
    isFetching,
    refetchProjects,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    selectedProjectId,
    projectDetails,
    isLoadingDetails,
    openProjectDetails,
    closeProjectDetails,
  } = useCustomerConstruction();

  const [activePhotoModal, setActivePhotoModal] = useState<string | null>(null);

  const getStatusBadge = (status: ProjectStatusType) => {
    switch (status) {
      case "IN_PROGRESS":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-800 border border-amber-300">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>Under Construction</span>
          </span>
        );
      case "COMPLETED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-green/15 text-green border border-green/30">
            <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
            <span>Delivered & Handed Over</span>
          </span>
        );
      case "PLANNED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-surface text-text-secondary border border-border-light">
            <Clock className="w-3.5 h-3.5 text-text-muted" />
            <span>Pre-Construction / Planned</span>
          </span>
        );
      case "PAUSED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Temporarily Paused</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. EXECUTIVE CONSTRUCTION HEADER & METRIC CARD           */}
      {/* ======================================================== */}
      <div className="bg-green text-white rounded-2xl p-6 sm:p-8 border border-gold/30 shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#C9A84C 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-bold uppercase tracking-wider">
            <HardHat className="w-3.5 h-3.5" />
            <span>Civil Engineering & Off-Plan Execution Suite</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-white">
            Off-Plan Construction & Live Project Tracking
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Monitor real-time structural milestones, certified engineering
            phases, and high-resolution on-site progress media for your off-plan
            property acquisitions.
          </p>
        </div>

        {/* Aggregate Completion Card */}
        <div className="lg:w-80 rounded-2xl bg-green-mid/90 border border-white/15 p-5 space-y-3 shrink-0 relative z-10">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
              Portfolio Progress Index
            </span>
            <span className="font-mono font-bold text-white text-sm">
              {stats.averageProgress}%
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(stats.averageProgress, 100)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-white/75 pt-0.5">
            <span>
              {stats.inProgress} Active Site{stats.inProgress !== 1 ? "s" : ""}
            </span>
            <span>
              {stats.completedMilestones} / {stats.totalMilestones} Milestones
            </span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. STATS OVERVIEW CARDS                                  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-border-light shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Tracked Projects
            </span>
            <Building2 className="w-4 h-4 text-green" />
          </div>
          <p className="font-serif-display text-2xl text-text-primary">
            {stats.total}
          </p>
          <span className="text-[11px] text-text-muted">
            Off-plan developments
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-border-light shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Under Active Build
            </span>
            <Activity className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-serif-display text-2xl text-text-primary">
            {stats.inProgress}
          </p>
          <span className="text-[11px] text-amber-700 font-medium">
            Active field operations
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-border-light shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Milestones Certified
            </span>
            <CheckCircle2 className="w-4 h-4 text-green" />
          </div>
          <p className="font-serif-display text-2xl text-text-primary">
            {stats.completedMilestones}
          </p>
          <span className="text-[11px] text-text-muted">
            of {stats.totalMilestones} total WBS stages
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-border-light shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Handed Over
            </span>
            <Sparkles className="w-4 h-4 text-gold" />
          </div>
          <p className="font-serif-display text-2xl text-text-primary">
            {stats.completed}
          </p>
          <span className="text-[11px] text-green font-medium">
            Fully delivered units
          </span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. CONTROLS BAR: STATUS TABS & SEARCH                    */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {(
            [
              { key: "ALL", label: `All Projects (${rawProjectsCount})` },
              { key: "IN_PROGRESS", label: `In Progress (${stats.inProgress})` },
              { key: "PLANNED", label: `Planned (${stats.planned})` },
              { key: "COMPLETED", label: `Delivered (${stats.completed})` },
            ] as { key: ConstructionStatusFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                statusFilter === tab.key
                  ? "bg-green text-white shadow-xs"
                  : "bg-surface hover:bg-bg-elevated text-text-secondary hover:text-text-primary border border-border-light"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Refresh */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search project code, estate..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
            />
          </div>

          <button
            type="button"
            onClick={() => refetchProjects()}
            className="p-2 rounded-xl border border-border-light bg-surface hover:bg-white text-text-secondary hover:text-green transition-colors cursor-pointer"
            title="Refresh construction records"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. PROJECTS DIRECTORY / CARDS STREAM                     */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-3 bg-white rounded-2xl border border-border-light">
          <div className="w-12 h-12 rounded-2xl bg-green/10 border border-green/20 flex items-center justify-center text-green shadow-xs">
            <HardHat className="w-6 h-6 animate-pulse text-gold" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif-display text-base text-text-primary">
              Connecting to Engineering & Field Ledger
            </h3>
            <p className="text-xs text-text-secondary max-w-sm">
              Loading off-plan development schedules, structural milestones, and
              certified site reports...
            </p>
          </div>
        </div>
      ) : projects.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-border-light space-y-3">
          <Building2 className="w-10 h-10 text-text-muted mx-auto" />
          <h3 className="font-serif-display text-lg text-text-primary">
            No Construction Projects Found
          </h3>
          <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
            {rawProjectsCount === 0
              ? "You do not have any active off-plan developments or self-builds linked to your client portfolio yet. When you acquire an off-plan parcel or estate unit, your engineering tracker will activate here automatically."
              : "No projects match the selected status or search query."}
          </p>
          {rawProjectsCount === 0 && (
            <div className="pt-2">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors"
              >
                <span>Browse Available Developments</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => {
            const progressPct = project.progress?.overallPercentage || 0;
            const completedMilestones =
              project.progress?.completedMilestones || 0;
            const totalMilestones = project.progress?.totalMilestones || 0;
            const latestUpdate = project.latestUpdate;

            return (
              <div
                key={project.id}
                className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs hover:border-green/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Card Header & Property Badge */}
                  <div className="p-6 border-b border-bg-elevated space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-green uppercase tracking-wider bg-green/10 px-2 py-0.5 rounded-md border border-green/20">
                            {project.projectCode}
                          </span>
                          {getStatusBadge(project.status)}
                        </div>
                        <h2 className="font-serif-display text-lg text-text-primary mt-1.5 group-hover:text-green transition-colors">
                          {project.name}
                        </h2>
                        {project.property && (
                          <div className="flex items-center gap-1.5 text-xs text-text-secondary mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                            <span className="truncate">
                              {project.property.title} —{" "}
                              {project.property.location}
                            </span>
                          </div>
                        )}
                      </div>

                      {project.property?.image && (
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-border-light bg-surface">
                          <img
                            src={project.property.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                    </div>

                    {/* Progress Bar & Telemetry */}
                    <div className="space-y-1.5 bg-surface p-3.5 rounded-xl border border-border-light">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-text-primary flex items-center gap-1.5">
                          <Hammer className="w-3.5 h-3.5 text-gold" />
                          <span>Construction Completion</span>
                        </span>
                        <span className="font-mono font-bold text-green text-sm">
                          {progressPct}%
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-border-light overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-gold to-green rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progressPct, 100)}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-text-muted pt-0.5">
                        <span>
                          {completedMilestones} of {totalMilestones} Milestones
                          Certified
                        </span>
                        {project.expectedEndDate && (
                          <span>
                            Est. Handover:{" "}
                            {new Date(
                              project.expectedEndDate
                            ).toLocaleDateString("en-GB", {
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* WBS Milestones Sequence Bar */}
                    {project.milestonesProgress.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary block">
                          Stage Roadmap (WBS):
                        </span>
                        <div className="flex items-center gap-1 overflow-x-auto pb-1">
                          {project.milestonesProgress.map((m) => {
                            const isDone = m.status === "COMPLETED";
                            const isInProg = m.status === "IN_PROGRESS";
                            return (
                              <div
                                key={m.sequence}
                                title={`${m.name} (${m.percentage}%) - ${m.status}`}
                                className={`px-2 py-1 rounded-md text-[10px] font-bold whitespace-nowrap flex items-center gap-1 ${
                                  isDone
                                    ? "bg-green/10 text-green border border-green/20"
                                    : isInProg
                                    ? "bg-amber-100 text-amber-800 border border-amber-300"
                                    : "bg-surface text-text-muted border border-border-light"
                                }`}
                              >
                                {isDone && (
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                )}
                                {isInProg && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                )}
                                <span>{m.name}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Latest Field Update Snippet */}
                  {latestUpdate && (
                    <div className="p-5 bg-surface/50 border-b border-bg-elevated space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-text-primary flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-green" />
                          <span>Latest On-Site Inspection Log</span>
                        </span>
                        <span className="text-text-muted">
                          {new Date(latestUpdate.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      <p className="text-xs text-text-secondary font-medium">
                        {latestUpdate.title}
                      </p>

                      <p className="text-[11px] text-text-secondary/80 line-clamp-2 leading-relaxed">
                        {latestUpdate.description}
                      </p>

                      {/* Photo Thumbnails */}
                      {latestUpdate.photos && latestUpdate.photos.length > 0 && (
                        <div className="flex items-center gap-2 pt-1 overflow-x-auto">
                          {latestUpdate.photos.slice(0, 4).map((url, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setActivePhotoModal(url)}
                              className="w-12 h-12 rounded-lg overflow-hidden border border-border-light shrink-0 hover:scale-105 transition-transform"
                            >
                              <img
                                src={url}
                                alt="Site update"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                          {latestUpdate.photos.length > 4 && (
                            <span className="text-[10px] font-bold text-text-muted bg-surface px-2 py-1 rounded border border-border-light">
                              +{latestUpdate.photos.length - 4} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Footer: Project Manager & Action */}
                <div className="p-4 bg-white flex items-center justify-between gap-3 text-xs">
                  {project.projectManager ? (
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-green text-gold flex items-center justify-center font-bold text-[10px] shrink-0">
                        {project.projectManager.firstName[0]}
                        {project.projectManager.lastName[0]}
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-bold text-text-primary truncate">
                          Engr. {project.projectManager.firstName}{" "}
                          {project.projectManager.lastName}
                        </span>
                        <span className="block text-[10px] text-text-muted">
                          Supervising Site Director
                        </span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-[11px] text-text-muted">
                      Site Project Director Assigned
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => openProjectDetails(project.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white transition-colors shrink-0 shadow-xs cursor-pointer"
                  >
                    <span>Inspect Full Dossier</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. DEEP DIVE PROJECT DOSSIER DRAWER (Framer Motion)      */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedProjectId && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProjectDetails}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            />

            {/* Slide-over Panel */}
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="w-screen max-w-2xl bg-white shadow-2xl flex flex-col"
              >
                {/* Drawer Header */}
                <div className="p-6 bg-green text-white border-b border-gold/30 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-gold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded border border-white/15">
                        {projectDetails?.project?.projectCode || "PROJECT"}
                      </span>
                      {projectDetails?.project?.status &&
                        getStatusBadge(projectDetails.project.status)}
                    </div>
                    <h2 className="font-serif-display text-xl sm:text-2xl text-white mt-1.5">
                      {projectDetails?.project?.name || "Loading Project..."}
                    </h2>
                    {projectDetails?.property && (
                      <p className="text-xs text-white/80 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gold" />
                        <span>
                          {projectDetails.property.title} —{" "}
                          {projectDetails.property.city},{" "}
                          {projectDetails.property.state}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={closeProjectDetails}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Body: Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {isLoadingDetails ? (
                    <div className="py-24 text-center space-y-3">
                      <RefreshCw className="w-7 h-7 animate-spin text-green mx-auto" />
                      <p className="text-xs text-text-secondary">
                        Loading detailed project roadmap & site media...
                      </p>
                    </div>
                  ) : !projectDetails ? (
                    <div className="py-20 text-center text-xs text-text-secondary">
                      Unable to retrieve project details.
                    </div>
                  ) : (
                    <>
                      {/* Overall Progress Progress Card */}
                      <div className="p-5 rounded-2xl bg-surface border border-border-light space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-text-primary">
                            Certified Structural Execution
                          </span>
                          <span className="font-mono font-bold text-green text-base">
                            {projectDetails.project.progress.overallPercentage}%
                          </span>
                        </div>

                        <div className="w-full h-3 rounded-full bg-border-light overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-gold to-green rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.min(
                                projectDetails.project.progress
                                  .overallPercentage,
                                100
                              )}%`,
                            }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-text-muted">
                          <span>
                            {
                              projectDetails.project.progress
                                .completedMilestones
                            }{" "}
                            of{" "}
                            {projectDetails.project.progress.totalMilestones}{" "}
                            Stages Certified
                          </span>
                          {projectDetails.project.expectedEndDate && (
                            <span>
                              Target Handover:{" "}
                              {new Date(
                                projectDetails.project.expectedEndDate
                              ).toLocaleDateString("en-GB", {
                                month: "long",
                                year: "numeric",
                              })}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Milestone WBS Breakdown */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-serif-display text-base text-text-primary flex items-center gap-2">
                            <Layers className="w-4 h-4 text-green" />
                            <span>Work Breakdown Structure (WBS) Roadmap</span>
                          </h3>
                        </div>

                        <div className="space-y-2.5">
                          {projectDetails.milestones.map((m) => {
                            const isDone = m.status === "COMPLETED";
                            const isInProg = m.status === "IN_PROGRESS";

                            return (
                              <div
                                key={m.id || m.sequence}
                                className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                                  isDone
                                    ? "bg-green/5 border-green/30"
                                    : isInProg
                                    ? "bg-amber-50/70 border-amber-300 ring-1 ring-amber-300/40"
                                    : "bg-surface border-border-light opacity-75"
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="w-5 h-5 rounded-full bg-surface border border-border-light text-[10px] font-bold flex items-center justify-center text-text-secondary">
                                      {m.sequence}
                                    </span>
                                    <h4 className="font-bold text-xs text-text-primary">
                                      {m.name}
                                    </h4>
                                    <span className="text-[10px] font-mono text-text-muted bg-white px-1.5 py-0.5 rounded border border-border-light">
                                      {m.percentage}% weight
                                    </span>
                                  </div>

                                  {m.description && (
                                    <p className="text-[11px] text-text-secondary leading-relaxed pl-7">
                                      {m.description}
                                    </p>
                                  )}

                                  {m.completedAt && (
                                    <p className="text-[10px] text-green font-semibold pl-7">
                                      Completed & Certified on{" "}
                                      {new Date(
                                        m.completedAt
                                      ).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                      })}
                                    </p>
                                  )}
                                </div>

                                <div className="shrink-0 pt-0.5">
                                  {getStatusBadge(m.status)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Field Engineering Updates Log */}
                      <div className="space-y-3 pt-2">
                        <h3 className="font-serif-display text-base text-text-primary flex items-center gap-2">
                          <Activity className="w-4 h-4 text-green" />
                          <span>
                            Field Engineering Updates & Site Inspections
                          </span>
                        </h3>

                        {projectDetails.fieldUpdates.length === 0 ? (
                          <div className="p-6 rounded-xl bg-surface border border-border-light text-center text-xs text-text-secondary">
                            No site progress logs recorded yet. Regular updates
                            will be posted as on-site civil works progress.
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {projectDetails.fieldUpdates.map((u, idx) => (
                              <div
                                key={u.id || idx}
                                className="p-5 rounded-xl border border-border-light bg-surface space-y-3"
                              >
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-bold text-text-primary">
                                    {u.title}
                                  </span>
                                  <span className="text-[11px] text-text-muted">
                                    {new Date(u.createdAt).toLocaleDateString(
                                      "en-GB",
                                      {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                      }
                                    )}
                                  </span>
                                </div>

                                <p className="text-xs text-text-secondary leading-relaxed whitespace-pre-line">
                                  {u.description}
                                </p>

                                {/* Media Gallery */}
                                {u.media && u.media.length > 0 && (
                                  <div className="pt-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary block mb-2">
                                      Site Photography & Visual Evidence (
                                      {u.media.length}):
                                    </span>
                                    <div className="grid grid-cols-3 gap-2">
                                      {u.media.map((m, mIdx) => (
                                        <button
                                          key={m.id || mIdx}
                                          type="button"
                                          onClick={() =>
                                            setActivePhotoModal(m.url)
                                          }
                                          className="relative aspect-video rounded-lg overflow-hidden border border-border-light bg-white hover:scale-105 transition-all group"
                                        >
                                          <img
                                            src={m.url}
                                            alt={u.title}
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                            <ExternalLink className="w-4 h-4" />
                                          </div>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Drawer Footer */}
                <div className="p-4 bg-white border-t border-border-light flex items-center justify-between gap-3 text-xs">
                  <span className="text-[11px] text-text-muted">
                    NIMI KINGS Engineering Quality Assurance Attested
                  </span>

                  <Link
                    href="/dashboard/customer/messages"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-gold" />
                    <span>Inquire with Project Director</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Photo Enlarger Modal */}
      {activePhotoModal && (
        <div
          onClick={() => setActivePhotoModal(null)}
          className="fixed inset-0 z-60 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden bg-black border border-white/20">
            <button
              onClick={() => setActivePhotoModal(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePhotoModal}
              alt="Site photo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

