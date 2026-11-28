"use client";

import { useState, useMemo } from "react";
import {
  useGetMyConstructionProjectsQuery,
  useGetMyConstructionProjectDetailsQuery,
} from "@/lib/features/customer/customerApi";
import {
  CustomerConstructionProjectItem,
  ProjectStatusType,
} from "@/types/customer";

export type ConstructionStatusFilter = "ALL" | ProjectStatusType;

export function useCustomerConstruction() {
  const [statusFilter, setStatusFilter] =
    useState<ConstructionStatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const {
    data: projectsResponse,
    isLoading: isLoadingProjects,
    isFetching: isFetchingProjects,
    refetch: refetchProjects,
  } = useGetMyConstructionProjectsQuery();

  const {
    data: projectDetails,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
  } = useGetMyConstructionProjectDetailsQuery(selectedProjectId || "", {
    skip: !selectedProjectId,
  });

  const projects = useMemo(
    () => projectsResponse?.data || [],
    [projectsResponse]
  );
  const count = projectsResponse?.count || 0;
  const averageProgress = projectsResponse?.averageProgress || 0;

  // Filter projects by status & search term
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesStatus =
        statusFilter === "ALL" || project.status === statusFilter;

      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.projectCode.toLowerCase().includes(q) ||
        project.property?.title.toLowerCase().includes(q) ||
        project.property?.location.toLowerCase().includes(q);

      return matchesStatus && matchesQuery;
    });
  }, [projects, statusFilter, searchQuery]);

  // Telemetry metrics
  const stats = useMemo(() => {
    const inProgress = projects.filter(
      (p) => p.status === "IN_PROGRESS"
    ).length;
    const completed = projects.filter((p) => p.status === "COMPLETED").length;
    const planned = projects.filter((p) => p.status === "PLANNED").length;

    const totalMilestones = projects.reduce(
      (acc, p) => acc + (p.progress?.totalMilestones || 0),
      0
    );
    const completedMilestones = projects.reduce(
      (acc, p) => acc + (p.progress?.completedMilestones || 0),
      0
    );

    return {
      total: count,
      inProgress,
      completed,
      planned,
      averageProgress,
      totalMilestones,
      completedMilestones,
    };
  }, [projects, count, averageProgress]);

  const openProjectDetails = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const closeProjectDetails = () => {
    setSelectedProjectId(null);
  };

  return {
    projects: filteredProjects,
    rawProjectsCount: count,
    stats,
    isLoading: isLoadingProjects,
    isFetching: isFetchingProjects,
    refetchProjects,
    // Status Filter & Search
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    // Deep-dive Dossier Drawer
    selectedProjectId,
    projectDetails,
    isLoadingDetails,
    isFetchingDetails,
    openProjectDetails,
    closeProjectDetails,
  };
}

