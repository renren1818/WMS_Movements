'use client';

import React, { useEffect, useState } from "react";
import { Box, Button, Grid, MenuItem, TextField, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import Map from "../../Components/Map/Map";
import BlocksLayout from "./layout";
import { useAuth } from "../../Context/UserContext";
import IUserInterface from "../../Interfaces/UserInterfaces/IUserInterface";
import { GetLetdownForklift, CreateLetdownAssignment, GetAllLetdownAssignment } from "../../Services/LetdownService";
import { IBlock } from "../../Interfaces/BlocksInterface";
import { LetdownAssignmentInterface } from "../../Interfaces/LetdownAssignmentInterface";
import SuccessDialog from "../../Reusable/SuccessDialogSupervisor";

type FromToKey = "Block" | "Side" | "Row" | "Level";

const UserScoreCard = ({ name, score, color, dot }: any) => (
  <div
    style={{
      margin: "5px 0",
      padding: "10px",
      width: "120px",
      textAlign: "center",
      backgroundColor: color === "blue" ? "#e6f0ff" : "#d3d3d3",
      borderRadius: "5px",
      position: "relative",
    }}
  >
    {dot && (
      <span
        style={{
          position: "absolute",
          top: "8px",
          left: "8px",
          width: "10px",
          height: "10px",
          backgroundColor: "#00ffff",
          borderRadius: "50%",
        }}
      />
    )}
    <div style={{ fontSize: "24px", fontWeight: "bold" }}>{score}</div>
    <div
      style={{
        marginTop: "5px",
        fontWeight: "bold",
        backgroundColor: "#0a2249ff",
        borderRadius: "4px",
        color: "#FFF",
      }}
    >
      {name}
    </div>
  </div>
);

export default function Page() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [employeeError, setEmployeeError] = useState("");
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [refetchAssignments, setRefetchAssignments] = useState(false);
  const { user } = useAuth();
  const [forkliftOperators, setForkliftOperators] = useState<IUserInterface[]>([]);
  const [letdownAssignments, setLetdownAssingments] = useState<LetdownAssignmentInterface[]>([]);
  const [blocksFromMap, setBlocksFromMap] = useState<IBlock[]>([]);
  const [fromToValues, setFromToValues] = useState({
    Block: { from: "", to: "" },
    Side: { from: "", to: "" },
    Row: { from: "", to: "" },
    Level: { from: "", to: "" },
  });

  useEffect(() => {
    const fetchOperators = async () => {
      if (user?.UserId) {
        const operators = await GetLetdownForklift(user.UserId);
        setForkliftOperators(operators);
      }
    };
    fetchOperators();
  }, [user]);

  const handleTogglePanel = () => {
    if (dropdownOpen) setDropdownOpen(false);
    setOpen((prev) => !prev);
  };

  const maxBlockId = Math.max(
    ...blocksFromMap
      .filter(
        (b) =>
          typeof b.BlockType === "string" &&
          (b.BlockType.toUpperCase().includes("LOW DENSITY") ||
            b.BlockType.toUpperCase().includes("HIGH DENSITY") ||
            b.BlockType.toUpperCase().includes("OVERSIZE DENSITY"))
      )
      .map((b) => Number(b.Code))
  );

  const limits: Record<FromToKey, { min: number; max: number }> = {
    Block: { min: 1, max: maxBlockId },
    Side: { min: 1, max: 2 },
    Row: { min: 1, max: 30 },
    Level: { min: 1, max: 5 },
  };

  const handleFromToChange = (field: FromToKey, type: "from" | "to", value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (value !== "") {
      const num = Number(value);
      const { min, max } = limits[field];
      if (num < min || num > max) return;
    }
    setFromToValues((prev) => ({
      ...prev,
      [field]: { ...prev[field], [type]: value },
    }));
  };

  const isFromToInvalid = (field: FromToKey) => {
    const { from, to } = fromToValues[field];
    if (!from || !to) return false;
    return Number(from) > Number(to);
  };

  const anyFromToInvalid = (["Block", "Side", "Row", "Level"] as FromToKey[]).some(isFromToInvalid);

  const handleAssign = async () => {
    if (!selectedEmployee) {
      setEmployeeError("Please select an employee");
      return;
    }
    if (anyFromToInvalid) return;
    setEmployeeError("");

    const assignment: any = {
      BlockFrom: Number(fromToValues.Block.from),
      BlockTo: Number(fromToValues.Block.to),
      SideFrom: Number(fromToValues.Side.from),
      SideTo: Number(fromToValues.Side.to),
      RowFrom: Number(fromToValues.Row.from),
      RowTo: Number(fromToValues.Row.to),
      LevelFrom: Number(fromToValues.Level.from),
      LevelTo: Number(fromToValues.Level.to),
      UserId: Number(selectedEmployee),
    };

    try {
      await CreateLetdownAssignment(assignment);
      setFromToValues({
        Block: { from: "", to: "" },
        Side: { from: "", to: "" },
        Row: { from: "", to: "" },
        Level: { from: "", to: "" },
      });
      setSelectedEmployee("");
      setSuccessDialogOpen(true);
      setRefetchAssignments(true);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedEmployee === "") {
      const fetchAllAssignment = async () => {
        try {
          if (user?.UserId) {
            const letdownAssignments = await GetAllLetdownAssignment();
            setLetdownAssingments(letdownAssignments);
            setRefetchAssignments(false);
          }
        } catch (error) {
          console.error("Error fetching picklist:", error);
        }
      };

      fetchAllAssignment();
    }
  }, [refetchAssignments]);

  console.log("blocksFromMap:", blocksFromMap)


  const handleModify = handleAssign;

  const getAssignmentCount = (userId: number) => {
    return letdownAssignments
      .filter(a => a.UserId === userId)
      .reduce((total, a) => {
        if (!a.Blocks) return total; // skip if null or empty
        const count = a.Blocks.split(',')
          .map(b => b.trim())
          .filter(b => b.length > 0).length;
        return total + count;
      }, 0);
  };

  return (
    <Box sx={{ width: "85vw", boxSizing: "border-box", padding: "10px", overflowY: "auto" }}>
      <Box sx={{ display: "flex", gap: "10px", flexWrap: { xs: "wrap", md: "nowrap" } }}>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            border: "1px solid #ccc",
            borderRadius: "5px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* <BlocksLayout>
            <Map
              {...({
                onBlocksLoaded: (blocks: IBlock[]) => {
                  const filteredBlocks = blocks.filter(
                    (b) =>
                      b.BlockType?.toUpperCase().includes("LOW DENSITY") ||
                      b.BlockType?.toUpperCase().includes("HIGH DENSITY")
                  );
                  setBlocksFromMap(filteredBlocks);
                },
              } as any)}
            />
          </BlocksLayout> */}

          <BlocksLayout>
            <Map
              {...({
                onBlocksLoaded: (blocks: IBlock[]) => {
                  setBlocksFromMap(blocks);
                },
              } as any)}
            />
          </BlocksLayout>

          <Box
            sx={{
              position: "absolute",
              top: 0,
              right: open ? 0 : "-340px",
              transition: "right 0.3s ease",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              borderRadius: "0 0 0 8px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              padding: "16px 20px",
              width: "320px",
              backdropFilter: "blur(5px)",
              zIndex: 1000,
              height: "360px",
            }}
          >
            <Button
              variant="contained"
              onClick={handleTogglePanel}
              sx={{
                position: "absolute",
                top: "50%",
                left: open ? "-215px" : "-200px",
                transform: "translateY(-80%) rotate(-90deg)",
                transformOrigin: "center",
                backgroundColor: "#0a2342",
                color: "white",
                borderRadius: "8px 8px 0 0",
                width: "410px",
                height: "30px",
                fontSize: ".9rem",
                fontWeight: "bold",
                letterSpacing: "1.2px",
                textTransform: "uppercase",
                "&:hover": { backgroundColor: "#133b7a", color: "white" },
                zIndex: 1500,
              }}
            >
              Assignment
              {open ? <ChevronRight sx={{ ml: 1.5 }} /> : <ChevronLeft sx={{ ml: 1.5 }} />}
            </Button>

            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1, color: "#0a2342", textAlign: "center" }}>
              Assignment
            </Typography>

            <Grid container spacing={1}>
              {(["Block", "Side", "Row", "Level"] as FromToKey[])?.map((label, idx) => {
                const invalid = isFromToInvalid(label);
                return (
                  <Grid key={idx} size={{ xs: 6 }}>
                    <Box sx={{ fontWeight: 600, mb: 0.5 }}>{label}</Box>
                    <Grid container spacing={1} alignItems="center">
                      <Grid size={{ xs: 5 }}>
                        <TextField
                          fullWidth
                          size="small"
                          value={fromToValues[label].from}
                          error={invalid}
                          onChange={(e) => handleFromToChange(label, "from", e.target.value)}
                          sx={invalid ? { "& .MuiOutlinedInput-root": { borderColor: "red" } } : {}}
                        />
                      </Grid>
                      <Grid size={{ xs: 1 }}>
                        <Typography textAlign="center" sx={{ fontWeight: "bold" }}>
                          -
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 5 }}>
                        <TextField
                          fullWidth
                          size="small"
                          value={fromToValues[label].to}
                          error={invalid}
                          onChange={(e) => handleFromToChange(label, "to", e.target.value)}
                          sx={invalid ? { "& .MuiOutlinedInput-root": { borderColor: "red" } } : {}}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                );
              })}

              {anyFromToInvalid && (
                <Grid size={{ xs: 12 }}>
                  <Typography color="error" sx={{ mt: 0.1, fontWeight: "bold", textAlign: "left" }}>
                    From cannot be greater than To
                  </Typography>
                </Grid>
              )}

              <Grid size={{ xs: 12 }}>
                <Box sx={{ fontWeight: 600, mb: 0.5 }}>Employee</Box>
                <TextField
                  select
                  fullWidth
                  size="small"
                  value={selectedEmployee}
                  onChange={(e) => {
                    setSelectedEmployee(e.target.value);
                    if (e.target.value) setEmployeeError("");
                  }}
                  SelectProps={{
                    open: dropdownOpen,
                    onOpen: () => setDropdownOpen(true),
                    onClose: () => setDropdownOpen(false),
                    MenuProps: { PaperProps: { sx: { zIndex: 20000 } } },
                  }}
                  error={!!employeeError}
                >
                  <MenuItem value="">Select</MenuItem>
                  {forkliftOperators?.map((emp) => (
                    <MenuItem key={emp.UserId} value={emp.UserId}>
                      {emp.FirstName} {emp.LastName || ""}
                    </MenuItem>
                  ))}
                </TextField>
                {employeeError && (
                  <Typography color="error" sx={{ mt: 0.5, fontWeight: "bold" }}>
                    {employeeError}
                  </Typography>
                )}
              </Grid>

              <Grid size={{ xs: 6 }}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: "#0a2342", "&:hover": { backgroundColor: "green", color: "white" } }}
                  onClick={handleAssign}
                >
                  Assign
                </Button>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: "#0a2342", "&:hover": { backgroundColor: "green", color: "white" } }}
                  onClick={handleModify}
                >
                  Modify
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* 🧩 Scoreboard - score based on letdownAssignments count */}
        <Box sx={{ width: "155px", display: "flex", flexDirection: "column", padding: "6px", overflowY: "auto", maxHeight: "calc(100vh - 150px)" }}>
          {forkliftOperators?.map((op, index) => (
            <UserScoreCard
              key={index}
              name={`${op.FirstName} ${op.LastName || ""}`}
              score={getAssignmentCount(op.UserId)}
              color="blue"
            />
          ))}
        </Box>
      </Box>

      <SuccessDialog
        open={successDialogOpen}
        onClose={() => setSuccessDialogOpen(false)}
        onBackToPanel={() => setSuccessDialogOpen(false)}
        message="Letdown assignment was successfully created!"
      />
    </Box>
  );
}
