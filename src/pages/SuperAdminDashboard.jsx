// import React from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Table, TableHead, TableRow, TableCell, TableBody } from "@/components/ui/table";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Plus, Eye } from "lucide-react";

// export const SuperAdminDashboard = () => {
//   return (
//     <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {/* Vendor Management */}
//       <Card>
//         <CardContent>
//           <h2 className="text-xl font-semibold mb-4">Vendor Management</h2>
//           <Button className="w-full flex items-center gap-2">
//             <Plus size={16} /> Create Vendor Account
//           </Button>
//         </CardContent>
//       </Card>
      
//       {/* Package Management */}
//       <Card>
//         <CardContent>
//           <h2 className="text-xl font-semibold mb-4">Package Management</h2>
//           <Button className="w-full flex items-center gap-2">
//             <Plus size={16} /> Add New Package
//           </Button>
//         </CardContent>
//       </Card>
      
//       {/* Booking & Purchase Status */}
//       <Card className="col-span-1 md:col-span-2 lg:col-span-3">
//         <CardContent>
//           <h2 className="text-xl font-semibold mb-4">User Transactions</h2>
//           <Tabs>
//             <TabsList>
//               <TabsTrigger value="bookings">Bookings</TabsTrigger>
//               <TabsTrigger value="purchases">Purchases</TabsTrigger>
//             </TabsList>
//             <TabsContent value="bookings">
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>#</TableCell>
//                     <TableCell>User</TableCell>
//                     <TableCell>Package</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell>Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   <TableRow>
//                     <TableCell>1</TableCell>
//                     <TableCell>John Doe</TableCell>
//                     <TableCell>Pokhara Adventure</TableCell>
//                     <TableCell>Confirmed</TableCell>
//                     <TableCell>
//                       <Button size="sm" variant="outline" className="flex items-center gap-2">
//                         <Eye size={16} /> View
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TabsContent>
//             <TabsContent value="purchases">
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>#</TableCell>
//                     <TableCell>User</TableCell>
//                     <TableCell>Package</TableCell>
//                     <TableCell>Amount</TableCell>
//                     <TableCell>Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   <TableRow>
//                     <TableCell>1</TableCell>
//                     <TableCell>Jane Smith</TableCell>
//                     <TableCell>Pokhara Hiking</TableCell>
//                     <TableCell>$200</TableCell>
//                     <TableCell>
//                       <Button size="sm" variant="outline" className="flex items-center gap-2">
//                         <Eye size={16} /> View
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TabsContent>
//           </Tabs>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default SuperAdminDashboard;
