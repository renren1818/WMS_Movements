import React from "react";
import { useBlocksContext } from "../../Context/BlockContext";
import { BlockTypes, BlockColors, BlockFullnessColors } from "../../Reusable/Enums/BlocksEnum";
import { useFetcher } from "../Fetcher";
import { useNavigate } from "react-router-dom"; // <-- Use React Router instead of Next.js

export default function useBlock(location: string[]) {
  const { blocks, toggleLocations } = useBlocksContext();
  const fetcher = useFetcher();
  const navigate = useNavigate(); // <-- React Router navigation

  const [items, setItems] = React.useState([]);

  const block = blocks.find((b) => b.Code === location[0]);

  const blockType = Object.keys(BlockTypes)[
    Object.values(BlockTypes).indexOf(block?.BlockType as BlockTypes)
  ];

  const colors = {
    block: BlockColors[blockType as keyof typeof BlockColors],
    fullness: BlockFullnessColors[blockType as keyof typeof BlockFullnessColors],
  };

  React.useEffect(() => {
    if (!block) return;

    if ([BlockTypes.HIGH, BlockTypes.HIGH_MINI].includes(block?.BlockType as BlockTypes)) {
      fetcher
        .POST("Block/GetBlockHighDensitySideViewList", {
          blockCode: block?.Code,
          side: location[1] ?? 1,
        })
        .then((result) => setItems((result.data.data as []).reverse()));
    } else {
      fetcher.GET(`location/GetLocationListByBlock?code=${block?.Code}`).then((result) => {
        const rows = result.data.data.map((d: any, index: number) => {
          return {
            side: index + 1,
            rows: d.RowLocations,
          };
        });

        setItems(rows);
      });
    }
  }, [blocks, block]);

  //// Redirect using React Router instead of Next.js redirect
  React.useEffect(() => {
    if (
      [BlockTypes.HIGH, BlockTypes.HIGH_MINI].includes(block?.BlockType as BlockTypes) &&
      location.length === 1
    ) {
      navigate(`${location[0]}/1`);
    }
  }, [block, location, navigate]);

  return {
    location,
    block,
    items,
    colors,
    toggleLocations,
  };
}
