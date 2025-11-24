'use client';

import React from 'react';
import { IBlock, IGridLayout, ILocation } from '../Interfaces/BlocksInterface';
import { useFetcher } from '../Hooks/Fetcher';
import { ISearchParams } from '../Interfaces/Context';
import { useAuth } from './UserContext';
import { LetdownAssignmentInterface } from '../Interfaces/LetdownAssignmentInterface';

interface BlocksContextProps { children: React.ReactNode };

interface IBlocksContext {

  blocks: IGridLayout[];
  locations: { items: ILocation[], min: string, max: string };
  toggleLocations: (location: ILocation) => void;
  blocksWithAssignedUsers: LetdownAssignmentInterface[];
  searchParams: ISearchParams;
  setSearchParameters: (params: ISearchParams) => void;

}

const BlocksContext = React.createContext<IBlocksContext>({} as IBlocksContext);

export const useBlocksContext = () => {
  return React.useContext(BlocksContext);
}

export default function BlocksContextProvider({ children }: BlocksContextProps) {
  const { user } = useAuth();
  const fetcher = useFetcher();

  const [blocks, setBlocks] = React.useState<IGridLayout[]>([]);
  const [blocksWithAssignedUsers, setBlocksWithAssignedUsers] = React.useState<LetdownAssignmentInterface[]>([]);
  const [locations, setLocations] = React.useState<{ items: ILocation[], min: string, max: string }>({ items: [], min: '', max: '' });
  const [searchParams, setSearchParams] = React.useState<ISearchParams>({ sku: '', location: undefined, blocks: [] });

  React.useEffect(() => {

    fetcher.GET(`http://localhost:44324/api/OutboundSupervisorLetdown/GetBlocksWithAssignedUsers?userId=${user?.UserId}`).then((result: any) => {
      setBlocksWithAssignedUsers(result.data.data);
    });

  }, []);

  React.useEffect(() => {

    fetcher.GET("http://localhost:44324/api/Block/GetBlockList").then((result) => {

      setBlocks([
        ...result.data.data.data
          .filter((d: IBlock) => d.Layout)
          .map((block: IBlock) => {
            return {
              ...block,
              i: block.Code,
              x: block.Layout?.GridX,
              y: block.Layout?.GridY,
              w: block.Layout?.ColumnSpan,
              h: block.Layout?.RowSpan,
            };
          }),
      ]);

    });
  }, []);

  const toggleLocations = (location: ILocation) => {

    setLocations(prevLocations => {

      const exists = prevLocations.items.find((l) => l.id === location.id);
      const locations: ILocation[] = exists ? prevLocations.items.filter((l) => l.id !== location.id) : [...prevLocations.items, location];
      const rows = locations.map((l) => l.row);

      return {
        items: locations,
        min: rows.length > 0 ? Math.min(...rows).toString() : '',
        max: rows.length > 0 ? Math.max(...rows).toString() : ''
      }

    });

  }

  const setSearchParameters = async (params: ISearchParams) => {

    setSearchParams({
      sku: params.sku!,
      location: params.location!,
      blocks: params.sku ? (await fetcher.GET(`Location/SearchLocationBySKU?sku=${params.sku}`)).data : []
    });

  }

  return (
    <BlocksContext.Provider
      value={{
        blocks,
        locations,
        toggleLocations,
        searchParams,
        setSearchParameters,
        blocksWithAssignedUsers,
      }}
    >
      {children}
    </BlocksContext.Provider>
  );

}
