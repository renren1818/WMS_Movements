import React from "react";
import GridLayout from "react-grid-layout";
import { IGridLayout } from "../../Interfaces/BlocksInterface";
import useMap from "../../Hooks/Blocks/MapHook";
import { useSession } from "../../Context/SessionContext";
import { useBlocksContext } from "../../Context/BlockContext";
import { useNavigate } from "react-router-dom";
interface MapProps {
  onBlocksLoaded?: (blocks: IGridLayout[]) => void;
}

export default function Map({ onBlocksLoaded }: MapProps) {
  const session = useSession();
  const { blocks, searchParams } = useBlocksContext();
  const map = useMap();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (onBlocksLoaded && blocks.length > 0) {
      onBlocksLoaded(blocks);
    }
  }, [blocks]);

  return (
    <GridLayout
      className="layout"
      layout={map.items}
      cols={40}
      rowHeight={session.isTablet ? 48 : 42}
      width={session.isTablet ? 1500 : 1500}
      verticalCompact={false}
      isResizable={false}
      isDraggable={false}
      style={{ margin: "10px 75px" }}
    >
      {map.items.map((block: IGridLayout) =>
        map.renderBlock(
          {
            skuBlocks: searchParams.blocks ?? [],
            onClick: (b) => navigate(`/blocks/${b.Code}`),
          },
          block
        )
      )}
    </GridLayout>
  );
}
