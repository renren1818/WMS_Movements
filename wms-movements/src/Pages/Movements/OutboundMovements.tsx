import { useState } from "react";
import { Box } from "@mui/material";
import Map from "../../Components/Map/Map";
import BlocksLayout from "./layout";
import { IBlock } from "../../Interfaces/BlocksInterface";

type FromToKey = "Block" | "Side" | "Row" | "Level";

export default function Page() {
  const [blocksFromMap, setBlocksFromMap] = useState<IBlock[]>([]);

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

  console.log("blocksFromMap:", blocksFromMap)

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
          <BlocksLayout>
            <Map
              {...({
                onBlocksLoaded: (blocks: IBlock[]) => {
                  setBlocksFromMap(blocks);
                },
              } as any)}
            />
          </BlocksLayout>


        </Box>
      </Box>

    </Box>
  );
}
