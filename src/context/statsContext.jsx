/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useGetSummaryQuery } from "@/services/dashboardApi";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "@/store/Slices/authSlice";

const StatsContext = createContext({
  stats: null,
  loading: false,
  refetch: () => {},
});

export const useStats = () => useContext(StatsContext);

export const StatsProvider = ({ children }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const {
    data: stats = null,
    isLoading: loading,
    refetch,
  } = useGetSummaryQuery(undefined, { skip: !isAuthenticated });

  return (
    <StatsContext.Provider value={{ stats, loading, refetch }}>
      {children}
    </StatsContext.Provider>
  );
};
