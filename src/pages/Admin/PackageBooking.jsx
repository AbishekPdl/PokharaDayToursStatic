import React, { useMemo } from 'react';
import { useTable } from 'react-table';
import { Header } from "../../components/Admin";

const Packages = () => {
  const dummyData = useMemo(() => [
    { orderId: 1, customerName: "John Doe", productName: "Bus Ticket", quantity: 2, price: "$50", orderDate: "2025-01-01", image: "https://via.placeholder.com/50" },
    { orderId: 2, customerName: "Jane Smith", productName: "Hotel Room", quantity: 1, price: "$100", orderDate: "2025-02-01", image: "https://via.placeholder.com/50" },
    { orderId: 3, customerName: "Alice Johnson", productName: "Tour Package", quantity: 3, price: "$150", orderDate: "2025-03-01", image: "https://via.placeholder.com/50" },
  ], []);

  const dummyColumns = useMemo(() => [
    { Header: 'Order ID', accessor: 'orderId' },
    { Header: 'Customer Name', accessor: 'customerName' },
    { Header: 'Product Name', accessor: 'productName' },
    { Header: 'Quantity', accessor: 'quantity' },
    { Header: 'Price', accessor: 'price' },
    { Header: 'Order Date', accessor: 'orderDate' },
    {
      Header: 'Image',
      accessor: 'image',
      Cell: ({ value }) => <img src={value} alt="product" width="50" height="50" />
    },
  ], []);

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = useTable({
    columns: dummyColumns,
    data: dummyData,
  });

  return (
    <div className='m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl'>
      <Header category="Dashboard" title="Packages" />
      <table {...getTableProps()} className="min-w-full table-auto border-collapse">
        <thead>
          {headerGroups.map((headerGroup, gIndex) => (
            <tr {...headerGroup.getHeaderGroupProps()} key={gIndex}>
              {headerGroup.headers.map((column, cIndex) => (
                <th {...column.getHeaderProps()} key={column.id || cIndex} className="px-6 py-3 border-b">
                  {column.render('Header')}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map((row, rowIndex) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} key={row.id || rowIndex}>
                {row.cells.map((cell, cellIndex) => (
                  <td {...cell.getCellProps()} key={cell.column.id || cellIndex} className="px-6 py-3 border-b">
                    {cell.render('Cell')}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Packages;
