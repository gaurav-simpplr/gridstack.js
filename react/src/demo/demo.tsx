import { ComponentProps, useEffect, useState } from "react";
import { GridStackOptions, GridStackWidget } from "gridstack";
import {
  ComponentDataType,
  ComponentMap,
  GridStackProvider,
  GridStackRender,
  GridStackRenderProvider,
  useGridStackContext,
} from "../../lib";
// import { GridStackRenderProvider } from "../../lib/grid-stack-render-provider-single";

import "gridstack/dist/gridstack.css";
import "./demo.css";

const CELL_HEIGHT = 1;
const BREAKPOINTS = [
  { c: 1, w: 700 },
  { c: 3, w: 850 },
  { c: 6, w: 950 },
  { c: 8, w: 1100 },
];

function Tile({ content }: { content: string }) {
  return (
  <div className="card">
  <div className="section">
    <div className="title">Tile Title</div>
    <div className="description">Tile Description</div>
    <div className="content">{content}</div>
  </div>
  </div>
  );
}

function Section() {
  return <div className="section-container"></div>
}

const COMPONENT_MAP: ComponentMap = {
  Tile,
  Section
  // ... other components here
};

// ! Content must be json string like this:
// { name: "Text", props: { content: "Item 1" } }
const gridOptions: GridStackOptions = {
  acceptWidgets: true,
  columnOpts: {
    breakpointForWindow: true,
    breakpoints: BREAKPOINTS,
    layout: "moveScale",
    columnMax: 12,
  },
  // margin: 10,
  margin: 0,
  cellHeight: CELL_HEIGHT,
  sizeToContent: true,
  subGridOpts: {
    sizeToContent: true,
    acceptWidgets: true,
    columnOpts: {
      breakpoints: BREAKPOINTS,
      layout: "moveScale",
    },
    // margin: 8,
    margin: 0,
    // minRow: 2,
    minRow: 0, 
    cellHeight: CELL_HEIGHT,
  },
  children: [
    // {
    //   id: "item1",      
    //   w: 12,
    //   x: 0,
    //   y: 0,      
    //   // h: 10,
    //   // h: 2,
    //   sizeToContent: true,
    //   // resizeToContentParent: ".card",
    //   content: JSON.stringify({
    //     name: "Tile",
    //     props: { content: "Item 1" },
    //   }),
    // },
    // {
    //   id: "item2",
    //   // h: 10,
    //   w: 2,
    //   x: 2,
    //   y: 0,
    //   sizeToContent: true,
    //   content: JSON.stringify({
    //     name: "Tile",
    //     props: { content: "Item 2" },
    //   }),
    // },
    {
      id: "section1",
      // h: 5,
      sizeToContent: true,
      content: JSON.stringify({
        name: "Section",
        props: { 
          id: "Section",
          title: "Sub Grid 1 Container"
        }
      }),
      subGridOpts: {
        acceptWidgets: true,
        cellHeight: CELL_HEIGHT,
        alwaysShowResizeHandle: false,
        column: "auto",
        // minRow: 2,
        minRow: 0, 
        // layout: "list",
        // margin: 8,
        margin: 0,
        children: [
          {
            id: "tile1",
            // locked: true,
            // noMove: true,
            // noResize: true,
            w: 4,
            x: 0,
            y: 0,
            // h: 2,
            content: JSON.stringify({
              name: "Tile",
              props: { content: "Tile 1 Content" },
            }), // Removing the content property at all removes the widget itself even if get the data from the component mapping reference
          },
          {
            id: "tile2",
            // h: 2,
            w: 4,
            x: 8,
            y: 1,            
            content: JSON.stringify({
              name: "Tile",
              props: { content: "Item 3" },
            }),
          },
          {
            id: "tile3",
            // h: 2,
            w: 4,
            x: 4,
            y: 0,
            content: JSON.stringify({
              name: "Tile",
              props: { content: "Item 4" },
            }),
          },
        ],
      },
      w: 12,
      x: 0,
      y: 2,      
    },
  ],
};

export function GridStackDemo() {
  // ! Uncontrolled
  const [initialOptions] = useState(gridOptions);
  const [initialOptions2] = useState({});

  return (
    <>
    <GridStackProvider initialOptions={initialOptions}>
      <Toolbar />
        <GridStackRenderProvider>
        <GridStackRender componentMap={COMPONENT_MAP} />
      </GridStackRenderProvider>
      <DebugInfo />
    </GridStackProvider>

    <GridStackProvider initialOptions={initialOptions2}>
      <Toolbar />
        <GridStackRenderProvider>
        <GridStackRender componentMap={COMPONENT_MAP} />
      </GridStackRenderProvider>
      <DebugInfo />
    </GridStackProvider>
    </>
  );
}

function Toolbar() {
  const { addWidget, addSubGrid } = useGridStackContext();

  return (
    <div
      style={{
        border: "1px solid gray",
        width: "100%",
        padding: "10px",
        marginBottom: "10px",
        display: "flex",
        flexDirection: "row",
        gap: "10px",
      }}
    >
      <button
        onClick={() => {
          const id = `widget-${Math.random().toString(36).substring(2, 15)}`;
          
          addWidget({
            id,
            w: 2,
            h: 2,
            x: 0,
            y: 0,
            content: JSON.stringify({
              name: "Text",
              props: { content: id },
            }),
          });
        }}
      >
        Add Text (2x2)
      </button>

      <button
        onClick={() => {
          const subGridId = `sub-grid-${Math.random().toString(36).substring(2, 15)}`;
          const widgetId = `widget-${Math.random().toString(36).substring(2, 15)}`;

          addSubGrid({
            id: subGridId,
            h: 5,
            noResize: false,
            sizeToContent: true,
            subGridOpts: {
              acceptWidgets: true,
              columnOpts: { breakpoints: BREAKPOINTS, layout: "moveScale" },
              margin: 8,
              minRow: 2,
              cellHeight: CELL_HEIGHT,
              children: [
                {
                  id: widgetId,
                  h: 1,
                  locked: true,
                  noMove: true,
                  noResize: true,
                  w: 12,
                  x: 0,
                  y: 0,
                  content: JSON.stringify({
                    name: "Text",
                    props: { content: "Sub Grid 1 Title" + widgetId },
                  }),
                },
              ],
            },
            w: 12,
            x: 0,
            y: 0,
          });
        }}
      >
        Add Sub Grid (12x1)
      </button>
    </div>
  );
}

function DebugInfo() {
  const { initialOptions, saveOptions } = useGridStackContext();

  const [realtimeOptions, setRealtimeOptions] = useState<
    GridStackOptions | GridStackWidget[] | undefined
  >(undefined);

  useEffect(() => {
    const timer = setInterval(() => {
      if (saveOptions) {
        const data = saveOptions();
        setRealtimeOptions(data);
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [saveOptions]);

  return (
    <div>
      <h2>Debug Info</h2>
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(2, 1fr)",
        }}
      >
        <div>
          <h3>Initial Options</h3>
          <pre
            style={{
              backgroundColor: "#f3f4f6",
              padding: "1rem",
              borderRadius: "0.25rem",
              overflow: "auto",
            }}
          >
            {JSON.stringify(initialOptions, null, 2)}
          </pre>
        </div>
        <div>
          <h3>Realtime Options (2s refresh)</h3>
          <pre
            style={{
              backgroundColor: "#f3f4f6",
              padding: "1rem",
              borderRadius: "0.25rem",
              overflow: "auto",
            }}
          >
            {JSON.stringify(realtimeOptions, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
