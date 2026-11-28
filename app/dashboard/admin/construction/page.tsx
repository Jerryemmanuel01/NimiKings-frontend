"use client";

import React, { useState, useMemo } from "react";
import {
  HardHat,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  Plus,
  X,
  ChevronRight,
  DollarSign,
  Camera,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Receipt,
  FileText,
  AlertCircle,
  Eye,
  Trash2,
  Edit3,
  Loader2,
  User,
  ShieldAlert,
} from "lucide-react";
import {
  useGetConstructionProjectsQuery,
  useGetConstructionProjectByIdQuery,
  useCreateConstructionProjectMutation,
  useUpdateConstructionProjectMutation,
  useDeleteConstructionProjectMutation,
  useCreateMilestoneMutation,
  useUpdateMilestoneMutation,
  useDeleteMilestoneMutation,
  useCreateProjectUpdateMutation,
  useRecordProjectExpenseMutation,
  useDeleteProjectExpenseMutation,
  useGetProjectFinancialSummaryQuery,
} from "@/lib/features/construction/constructionApi";
import { useGetPropertiesQuery } from "@/lib/features/properties/propertiesApi";
import { Property } from "@/types/property";
import {
  ConstructionProjectStatus,
  ConstructionProjectListItem,
  CreateConstructionProjectPayload,
} from "@/types/construction";

type ActiveTab = "overview" | "milestones" | "updates" | "financials";

export default function AdminConstructionPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeDrawerTab, setActiveDrawerTab] = useState<ActiveTab>("overview");

  // Fetch projects list
  const {
    data: projectsResponse,
    isLoading: isLoadingProjects,
    isFetching,
    refetch,
  } = useGetConstructionProjectsQuery({
    search: searchQuery || undefined,
    status: selectedStatus !== "ALL" ? (selectedStatus as ConstructionProjectStatus) : undefined,
    limit: 50,
  });

  // Fetch properties for project linking
  const { data: propertiesList } = useGetPropertiesQuery();

  // Single project dossier query
  const {
    data: projectDossier,
    isLoading: isLoadingDossier,
    refetch: refetchDossier,
  } = useGetConstructionProjectByIdQuery(selectedProjectId || "", {
    skip: !selectedProjectId,
  });

  // Financial summary query
  const {
    data: financialData,
    isLoading: isLoadingFinancials,
  } = useGetProjectFinancialSummaryQuery(selectedProjectId || "", {
    skip: !selectedProjectId || activeDrawerTab !== "financials",
  });

  // Mutations
  const [createProject, { isLoading: isCreating }] = useCreateConstructionProjectMutation();
  const [updateProject, { isLoading: isUpdating }] = useUpdateConstructionProjectMutation();
  const [deleteProject, { isLoading: isDeleting }] = useDeleteConstructionProjectMutation();
  const [createMilestone, { isLoading: isCreatingMilestone }] = useCreateMilestoneMutation();
  const [updateMilestone] = useUpdateMilestoneMutation();
  const [deleteMilestone] = useDeleteMilestoneMutation();
  const [createProjectUpdate, { isLoading: isCreatingUpdate }] = useCreateProjectUpdateMutation();
  const [recordExpense, { isLoading: isRecordingExpense }] = useRecordProjectExpenseMutation();
  const [deleteExpense] = useDeleteProjectExpenseMutation();

  // New Project Form State
  const [projectForm, setProjectForm] = useState<CreateConstructionProjectPayload>({
    name: "",
    projectCode: "",
    description: "",
    propertyId: "",
    status: "PLANNED",
    budget: 50000000,
    startDate: "",
    expectedEndDate: "",
  });

  // Milestone Form State
  const [milestoneName, setMilestoneName] = useState("");
  const [milestoneDescription, setMilestoneDescription] = useState("");
  const [milestoneWeight, setMilestoneWeight] = useState<number>(20);
  const [milestoneSequence, setMilestoneSequence] = useState<number>(1);

  // Field Update Form State
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateNotes, setUpdateNotes] = useState("");
  const [updateProgress, setUpdateProgress] = useState<number>(10);
  const [updatePhotoUrl, setUpdatePhotoUrl] = useState("");

  // Expense Form State
  const [expenseCategory, setExpenseCategory] = useState("MATERIALS");
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState<number>(1000000);
  const [expenseDate, setExpenseDate] = useState("");

  // Stats Aggregation
  const projects = useMemo(() => projectsResponse?.data || [], [projectsResponse]);

  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const activeProjects = projects.filter(
      (p) => p.status === "IN_PROGRESS" || p.status === "PLANNED"
    ).length;
    const completedProjects = projects.filter((p) => p.status === "COMPLETED").length;
    const totalBudget = projects.reduce((acc, p) => acc + (p.budget || 0), 0);
    const totalSpent = projects.reduce((acc, p) => acc + (p.financials?.totalExpenses || 0), 0);
    const avgProgress =
      totalProjects > 0
        ? Math.round(
            projects.reduce((acc, p) => acc + (p.progressPercentage || 0), 0) / totalProjects
          )
        : 0;

    return { totalProjects, activeProjects, completedProjects, totalBudget, totalSpent, avgProgress };
  }, [projects]);

  // Handle Project Creation
  const handleCreateProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.name || !projectForm.budget) {
      alert("Project title and capital budget are required.");
      return;
    }

    try {
      await createProject({
        ...projectForm,
        propertyId: projectForm.propertyId || undefined,
        startDate: projectForm.startDate ? new Date(projectForm.startDate).toISOString() : undefined,
        expectedEndDate: projectForm.expectedEndDate ? new Date(projectForm.expectedEndDate).toISOString() : undefined,
        budget: Number(projectForm.budget),
      }).unwrap();

      setIsCreateModalOpen(false);
      setProjectForm({
        name: "",
        projectCode: "",
        description: "",
        propertyId: "",
        status: "PLANNED",
        budget: 50000000,
        startDate: "",
        expectedEndDate: "",
      });
      refetch();
    } catch (err: any) {
      alert(err?.data?.message || "Failed to initialize project");
    }
  };

  // Handle Project Status Update
  const handleStatusChange = async (projectId: string, newStatus: ConstructionProjectStatus) => {
    try {
      await updateProject({ id: projectId, body: { status: newStatus } }).unwrap();
      refetch();
      if (selectedProjectId === projectId) refetchDossier();
    } catch (err: any) {
      alert(err?.data?.message || "Status update failed");
    }
  };

  // Handle Milestone Add
  const handleAddMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId || !milestoneName) return;

    try {
      await createMilestone({
        projectId: selectedProjectId,
        body: {
          name: milestoneName,
          description: milestoneDescription || undefined,
          sequence: Number(milestoneSequence),
          percentage: Number(milestoneWeight),
          status: "PLANNED",
        },
      }).unwrap();

      setMilestoneName("");
      setMilestoneDescription("");
      setMilestoneWeight(20);
      setMilestoneSequence((prev) => prev + 1);
      refetchDossier();
      refetch();
    } catch (err: any) {
      alert(err?.data?.message || "Failed to add milestone");
    }
  };

  // Handle Milestone Status Toggle
  const handleMilestoneStatusToggle = async (milestoneId: string, currentStatus: ConstructionProjectStatus) => {
    if (!selectedProjectId) return;
    const nextStatus = currentStatus === "COMPLETED" ? "IN_PROGRESS" : "COMPLETED";

    try {
      await updateMilestone({
        id: milestoneId,
        projectId: selectedProjectId,
        body: { status: nextStatus },
      }).unwrap();
      refetchDossier();
      refetch();
    } catch (err: any) {
      alert(err?.data?.message || "Failed to update milestone status");
    }
  };

  // Handle Add Field Update
  const handleAddFieldUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId || !updateTitle) return;

    try {
      await createProjectUpdate({
        projectId: selectedProjectId,
        body: {
          title: updateTitle,
          description: updateNotes || updateTitle,
          progressPercentage: Number(updateProgress),
          media: updatePhotoUrl
            ? [
                {
                  type: "IMAGE",
                  url: updatePhotoUrl,
                  storageKey: `construction/${selectedProjectId}/${Date.now()}.jpg`,
                },
              ]
            : undefined,
        },
      }).unwrap();

      setUpdateTitle("");
      setUpdateNotes("");
      setUpdatePhotoUrl("");
      refetchDossier();
      refetch();
    } catch (err: any) {
      alert(err?.data?.message || "Failed to log progress update");
    }
  };

  // Handle Add Expense
  const handleRecordExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId || !expenseDescription || !expenseAmount) return;

    try {
      await recordExpense({
        projectId: selectedProjectId,
        body: {
          category: expenseCategory,
          description: expenseDescription,
          amount: Number(expenseAmount),
          currency: "NGN",
          expenseDate: expenseDate ? new Date(expenseDate).toISOString() : new Date().toISOString(),
        },
      }).unwrap();

      setExpenseDescription("");
      setExpenseAmount(1000000);
      refetchDossier();
      refetch();
    } catch (err: any) {
      alert(err?.data?.message || "Failed to log expense");
    }
  };

  const getStatusBadge = (status: ConstructionProjectStatus) => {
    switch (status) {
      case "IN_PROGRESS":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Under Construction
          </span>
        );
      case "COMPLETED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0A6033]/10 text-[#0A6033] border border-[#0A6033]/30">
            <CheckCircle2 className="w-3 h-3 text-[#C9A84C]" />
            Delivered & Handed Over
          </span>
        );
      case "ON_HOLD":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3" />
            On Hold
          </span>
        );
      case "CANCELLED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200">
            <ShieldAlert className="w-3 h-3" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <Clock className="w-3 h-3" />
            Planned Phase
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* ======================================================== */}
      {/* 1. EXECUTIVE HEADER & ACTIONS                            */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0A6033] via-[#0E7A42] to-[#0A6033] text-white p-6 sm:p-8 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md text-[#C9A84C] border border-[#C9A84C]/30 mb-2">
            <HardHat className="w-3.5 h-3.5 text-[#C9A84C]" />
            Capital Infrastructure & Off-Plan Developments
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
            Infrastructure & Construction Desk
          </h1>
          <p className="text-sm text-white/80 max-w-2xl font-light">
            Monitor off-plan projects, supervise engineering milestones, track structural field logs, and enforce capital expenditure budgets.
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-[#C9A84C] hover:bg-[#b8953d] text-[#1C1916] transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Initialize Capital Project
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. TOP KPI CARDS                                         */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E8E6DF] shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Developments</span>
            <Building2 className="w-4 h-4 text-[#0A6033]" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#1C1916]">{stats.activeProjects}</div>
          <p className="text-xs text-slate-500 mt-1">Out of {stats.totalProjects} total catalog projects</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E6DF] shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Committed Capital Budget</span>
            <DollarSign className="w-4 h-4 text-[#C9A84C]" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#1C1916]">
            ₦{(stats.totalBudget / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M
          </div>
          <p className="text-xs text-slate-500 mt-1">Aggregate infrastructure capital</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E6DF] shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Disbursed / Spent</span>
            <Receipt className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#1C1916]">
            ₦{(stats.totalSpent / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {stats.totalBudget > 0 ? Math.round((stats.totalSpent / stats.totalBudget) * 100) : 0}% budget utilization
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E6DF] shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Physical Completion</span>
            <TrendingUp className="w-4 h-4 text-[#0A6033]" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#1C1916]">{stats.avgProgress}%</div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#0A6033] to-[#C9A84C] h-1.5 rounded-full"
              style={{ width: `${stats.avgProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. FILTERS & SEARCH BAR                                  */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#E8E6DF] shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search developments, codes, or descriptions..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A6033] focus:bg-white text-slate-800"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {(["ALL", "PLANNED", "IN_PROGRESS", "ON_HOLD", "COMPLETED", "CANCELLED"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
                selectedStatus === st
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. PROJECTS DIRECTORY LIST / GRID                         */}
      {/* ======================================================== */}
      {isLoadingProjects ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-[#E8E6DF]">
          <Loader2 className="w-8 h-8 text-[#0A6033] animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Loading infrastructure project registry...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-[#E8E6DF] p-6 space-y-4">
          <HardHat className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-serif font-bold text-slate-800">No Construction Projects Found</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            No projects match your filter. You can initialize a new infrastructure or off-plan development project anytime.
          </p>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-[#0A6033] text-white hover:bg-[#147A43]"
          >
            <Plus className="w-4 h-4" />
            Initialize Capital Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-[#E8E6DF] hover:border-[#0A6033]/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-5 space-y-4">
                {/* Header Badge & Code */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#C9A84C] bg-[#C9A84C]/10 px-2.5 py-1 rounded-md border border-[#C9A84C]/20">
                    {project.projectCode}
                  </span>
                  {getStatusBadge(project.status)}
                </div>

                {/* Title & Property */}
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#1C1916] group-hover:text-[#0A6033] transition-colors line-clamp-1">
                    {project.name}
                  </h3>
                  {project.property ? (
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 line-clamp-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{project.property.title} ({project.property.city}, {project.property.state})</span>
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 mt-1 italic">Standalone Development (No Property Linked)</p>
                  )}
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Physical Progress</span>
                    <span className="text-[#0A6033]">{project.progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#0A6033] to-[#C9A84C] h-2 rounded-full transition-all duration-500"
                      style={{ width: `${project.progressPercentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>{project.counts.milestones} Milestones</span>
                    <span>{project.counts.updates} Field Logs</span>
                  </div>
                </div>

                {/* Financial overview */}
                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Budget</span>
                    <span className="font-semibold text-slate-800">
                      ₦{(project.budget / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Spent</span>
                    <span className="font-semibold text-slate-800">
                      ₦{((project.financials?.totalExpenses || 0) / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-4 bg-slate-50 border-t border-[#E8E6DF] flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    setActiveDrawerTab("overview");
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] transition-all cursor-pointer shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View 360° Dossier
                </button>

                <select
                  value={project.status}
                  onChange={(e) => handleStatusChange(project.id, e.target.value as ConstructionProjectStatus)}
                  className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0A6033] cursor-pointer"
                >
                  <option value="PLANNED">Planned</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="ON_HOLD">On Hold</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. MODAL: INITIALIZE NEW PROJECT                         */}
      {/* ======================================================== */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-[#E8E6DF] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#E8E6DF] sticky top-0 bg-white z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0A6033]/10 flex items-center justify-center text-[#0A6033]">
                  <HardHat className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#1C1916]">Initialize Capital Project</h3>
                  <p className="text-xs text-slate-500">Add an off-plan development or infrastructure project</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProjectSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NIMI Palms Luxury Duplexes - Phase 1"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Project Code (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. NK-CP-LEK-01"
                    value={projectForm.projectCode}
                    onChange={(e) => setProjectForm({ ...projectForm, projectCode: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Initial Status
                  </label>
                  <select
                    value={projectForm.status}
                    onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as ConstructionProjectStatus })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                  >
                    <option value="PLANNED">PLANNED (Pre-Construction)</option>
                    <option value="IN_PROGRESS">IN_PROGRESS (Under Construction)</option>
                    <option value="ON_HOLD">ON_HOLD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Link to Physical Property Asset
                </label>
                <select
                  value={projectForm.propertyId}
                  onChange={(e) => setProjectForm({ ...projectForm, propertyId: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                >
                  <option value="">-- No linked property (Standalone site) --</option>
                  {propertiesList?.map((prop: Property) => (
                    <option key={prop.id} value={prop.id}>
                      {prop.title} - {prop.corridor}, {prop.state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Capital Budget (NGN ₦) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={projectForm.budget}
                    onChange={(e) => setProjectForm({ ...projectForm, budget: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Expected Completion Date
                  </label>
                  <input
                    type="date"
                    value={projectForm.expectedEndDate}
                    onChange={(e) => setProjectForm({ ...projectForm, expectedEndDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Structural Scope & Deliverables
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail engineering deliverables, foundations, roofing, finishings, and amenities..."
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#0A6033] text-white hover:bg-[#147A43] cursor-pointer disabled:opacity-50"
                >
                  {isCreating && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save & Initialize Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. DRAWER: 360° PROJECT DOSSIER                          */}
      {/* ======================================================== */}
      {selectedProjectId && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-6 bg-[#0A6033] text-white flex items-center justify-between border-b border-[#C9A84C]/30">
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold text-[#C9A84C] bg-white/10 px-2 py-0.5 rounded">
                  {projectDossier?.project?.projectCode || "PROJECT DOSSIER"}
                </span>
                <h2 className="text-xl font-serif font-bold text-white">
                  {projectDossier?.project?.name || "Loading Project..."}
                </h2>
              </div>
              <button
                onClick={() => setSelectedProjectId(null)}
                className="text-white/80 hover:text-white p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 px-6 pt-3 bg-slate-50 border-b border-slate-200">
              <button
                onClick={() => setActiveDrawerTab("overview")}
                className={`pb-3 px-3 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                  activeDrawerTab === "overview"
                    ? "border-[#0A6033] text-[#0A6033]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Overview & Specs
              </button>
              <button
                onClick={() => setActiveDrawerTab("milestones")}
                className={`pb-3 px-3 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
                  activeDrawerTab === "milestones"
                    ? "border-[#0A6033] text-[#0A6033]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Milestones & WBS
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200 text-slate-700">
                  {projectDossier?.milestones?.length || 0}
                </span>
              </button>
              <button
                onClick={() => setActiveDrawerTab("updates")}
                className={`pb-3 px-3 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
                  activeDrawerTab === "updates"
                    ? "border-[#0A6033] text-[#0A6033]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Field Logs & Media
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200 text-slate-700">
                  {projectDossier?.recentUpdates?.length || 0}
                </span>
              </button>
              <button
                onClick={() => setActiveDrawerTab("financials")}
                className={`pb-3 px-3 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                  activeDrawerTab === "financials"
                    ? "border-[#0A6033] text-[#0A6033]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Financials & Ledger
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isLoadingDossier ? (
                <div className="py-20 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-[#0A6033] animate-spin" />
                  <p className="text-sm text-slate-500">Loading complete dossier...</p>
                </div>
              ) : (
                <>
                  {/* TAB 1: OVERVIEW */}
                  {activeDrawerTab === "overview" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Status</span>
                          <span className="font-semibold text-xs text-slate-800">
                            {projectDossier?.project?.status}
                          </span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Progress</span>
                          <span className="font-semibold text-xs text-[#0A6033]">
                            {projectDossier?.progress?.overallPercentage}%
                          </span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Budget</span>
                          <span className="font-semibold text-xs text-slate-800">
                            ₦{((projectDossier?.financials?.budget || 0) / 1000000).toLocaleString()}M
                          </span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Spent</span>
                          <span className="font-semibold text-xs text-slate-800">
                            ₦{((projectDossier?.financials?.totalExpenses || 0) / 1000000).toLocaleString()}M
                          </span>
                        </div>
                      </div>

                      {projectDossier?.project?.description && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                            Technical Scope & Scope of Work
                          </h4>
                          <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200 leading-relaxed">
                            {projectDossier.project.description}
                          </p>
                        </div>
                      )}

                      {projectDossier?.property && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                            Linked Asset Record
                          </h4>
                          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                            <Building2 className="w-8 h-8 text-[#0A6033]" />
                            <div>
                              <div className="font-serif font-bold text-sm text-slate-800">
                                {projectDossier.property.title}
                              </div>
                              <div className="text-xs text-slate-500">
                                {projectDossier.property.address}, {projectDossier.property.city}, {projectDossier.property.state}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: MILESTONES & WBS */}
                  {activeDrawerTab === "milestones" && (
                    <div className="space-y-6">
                      {/* Add Milestone Form */}
                      <form onSubmit={handleAddMilestone} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A6033] flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" />
                          Add Project Milestone / Phase
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              required
                              placeholder="Phase Name (e.g. Foundation & Substructure)"
                              value={milestoneName}
                              onChange={(e) => setMilestoneName(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                          <div>
                            <input
                              type="number"
                              required
                              min={1}
                              max={100}
                              placeholder="Weight % (e.g. 20)"
                              value={milestoneWeight}
                              onChange={(e) => setMilestoneWeight(Number(e.target.value))}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                        </div>
                        <button
                          type="submit"
                          disabled={isCreatingMilestone}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] cursor-pointer"
                        >
                          {isCreatingMilestone ? "Saving..." : "Add Milestone"}
                        </button>
                      </form>

                      {/* Milestones List */}
                      <div className="space-y-2">
                        {projectDossier?.milestones?.length === 0 ? (
                          <p className="text-xs text-slate-400 italic text-center py-6">No milestones defined yet.</p>
                        ) : (
                          projectDossier?.milestones?.map((m) => (
                            <div
                              key={m.id}
                              className="p-3.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-3 shadow-sm hover:border-[#0A6033]/30"
                            >
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => handleMilestoneStatusToggle(m.id, m.status)}
                                  className={`w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                                    m.status === "COMPLETED"
                                      ? "bg-[#0A6033] text-white"
                                      : "border-2 border-slate-300 text-transparent hover:border-[#0A6033]"
                                  }`}
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                                <div>
                                  <div className="text-sm font-semibold text-slate-800">{m.name}</div>
                                  <div className="text-xs text-slate-500">
                                    Weight: {m.percentageWeight}% &bull; Seq: {m.sequence}
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                m.status === "COMPLETED"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}>
                                {m.status}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: FIELD LOGS & UPDATES */}
                  {activeDrawerTab === "updates" && (
                    <div className="space-y-6">
                      {/* Log Update Form */}
                      <form onSubmit={handleAddFieldUpdate} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A6033] flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5" />
                          Dispatch Field Progress Update
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              required
                              placeholder="Headline (e.g. Second Floor Decking Cast)"
                              value={updateTitle}
                              onChange={(e) => setUpdateTitle(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                          <div>
                            <input
                              type="number"
                              required
                              min={0}
                              max={100}
                              placeholder="Progress %"
                              value={updateProgress}
                              onChange={(e) => setUpdateProgress(Number(e.target.value))}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                        </div>

                        <input
                          type="url"
                          placeholder="Site photo / CDN image URL (optional)"
                          value={updatePhotoUrl}
                          onChange={(e) => setUpdatePhotoUrl(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                        />

                        <textarea
                          rows={2}
                          placeholder="Engineering observations, quality tests, curing notes..."
                          value={updateNotes}
                          onChange={(e) => setUpdateNotes(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                        />

                        <button
                          type="submit"
                          disabled={isCreatingUpdate}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] cursor-pointer"
                        >
                          {isCreatingUpdate ? "Publishing..." : "Publish Progress Log"}
                        </button>
                      </form>

                      {/* Updates Timeline */}
                      <div className="space-y-4">
                        {projectDossier?.recentUpdates?.length === 0 ? (
                          <p className="text-xs text-slate-400 italic text-center py-6">No field updates logged yet.</p>
                        ) : (
                          projectDossier?.recentUpdates?.map((upd) => (
                            <div key={upd.id} className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 shadow-sm">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-[#0A6033]">{upd.progressPercentage}% Completed</span>
                                <span className="text-slate-400">{new Date(upd.createdAt).toLocaleDateString()}</span>
                              </div>
                              <h5 className="font-serif font-bold text-sm text-slate-800">{upd.title}</h5>
                              <p className="text-xs text-slate-600 leading-relaxed">{upd.description}</p>
                              {upd.media && upd.media.length > 0 && (
                                <div className="flex gap-2 pt-2 overflow-x-auto">
                                  {upd.media.map((med, idx) => (
                                    <img
                                      key={idx}
                                      src={med.url}
                                      alt="Field site capture"
                                      className="w-24 h-24 object-cover rounded-lg border border-slate-200"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: FINANCIALS & LEDGER */}
                  {activeDrawerTab === "financials" && (
                    <div className="space-y-6">
                      {/* Record Expense Voucher */}
                      <form onSubmit={handleRecordExpense} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A6033] flex items-center gap-1.5">
                          <Receipt className="w-3.5 h-3.5" />
                          Record Capital Expenditure Voucher
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <select
                              value={expenseCategory}
                              onChange={(e) => setExpenseCategory(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            >
                              <option value="MATERIALS">MATERIALS</option>
                              <option value="LABOUR">LABOUR</option>
                              <option value="EQUIPMENT">EQUIPMENT</option>
                              <option value="PERMITS">PERMITS</option>
                              <option value="SUBCONTRACTOR">SUBCONTRACTOR</option>
                              <option value="LOGISTICS">LOGISTICS</option>
                              <option value="OTHER">OTHER</option>
                            </select>
                          </div>
                          <div>
                            <input
                              type="number"
                              required
                              min={1}
                              placeholder="Amount (NGN ₦)"
                              value={expenseAmount}
                              onChange={(e) => setExpenseAmount(Number(e.target.value))}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                          <div>
                            <input
                              type="date"
                              value={expenseDate}
                              onChange={(e) => setExpenseDate(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                            />
                          </div>
                        </div>

                        <input
                          type="text"
                          required
                          placeholder="Itemized narrative (e.g. 500 bags Dangote 42.5R Portland cement)"
                          value={expenseDescription}
                          onChange={(e) => setExpenseDescription(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0A6033]"
                        />

                        <button
                          type="submit"
                          disabled={isRecordingExpense}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] cursor-pointer"
                        >
                          {isRecordingExpense ? "Posting..." : "Post Expense Voucher"}
                        </button>
                      </form>

                      {/* Category Breakdown if Available */}
                      {financialData?.financialSummary?.categoryBreakdown && (
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                            Spend By Category Breakdown
                          </h5>
                          <div className="grid grid-cols-2 gap-2">
                            {financialData.financialSummary.categoryBreakdown.map((cb, idx) => (
                              <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200">
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">{cb.category}</span>
                                <span className="text-sm font-bold text-slate-800">
                                  ₦{(cb.totalAmount).toLocaleString()}
                                </span>
                                <span className="text-[10px] text-slate-500 block">
                                  {cb.percentageOfTotalSpend}% of total spend
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
