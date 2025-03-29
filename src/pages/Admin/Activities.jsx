import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import AddActivities from "../../components/Admin/AddActivities";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import EditActivities from "../../components/Admin/EditActivities";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";

const Activities = () => {
  const [showAddActivities, setShowAddActivities] = useState(false);
  const [updateActivitiesId, setUpdateActivitiesId] = useState(null);
  const [showEditActivities, setShowEditActivities] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedActivitiesId, setSelectedActivitiesId] = useState(false);

  const [updateFormData, setUpdateFormData] = useState({
    activities_title: "",
    activities_description: "",
    activities_price: "",
    activities_duration: "",
    activities_destination: "",
    activiitiesImageurl: "",
    activities_itinerary: "",
    activities_titleDescription: "",
  });

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8086/api/public/all-activities"
        );
        setActivities(response.data);
      } catch (error) {
        setError("Error fetching tour activities");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [reloadTrigger]);

  const confirmDelete = async (activitiesId) => {
    // console.log('confirmDelete called with activitiesId:', activitiesId);
    // console.log('selectedActivitiesId state:',
    //   seLectedActivitiesId);
    if (activitiesId) {
      try {
        // console.log("Attempting to delete:",activitiesId);
        const response = await axios.delete(
          `http://localhost:8086/api/super-admin/delete-activities/${activitiesId}`
        );
        // console.log('delete response:', response);

        if (response.status === 200) {
          console.log("Delete successful");
          toast.success("Activities Deleted successfully!");
          setShowConfirm(false);
          setSelectedActivitiesId(null);
          setReloadTrigger((prev) => !prev);
        }
      } catch (error) {
        // console.error('Delete failed:', error);
        // console.error('Error details:', error.response?.data);
        setError("Failed to delete activities. Please try again.");
        toast.error("Failed to delete activities. Please try again.");
      }
    } else {
      // console.error("Activities ID is missing.");
      setError("Invalid activities. Cannot delete.");
    }
  };

  const handleDelete = (activitiesId) => {
    console.log("Delete initiated for activities:", activitiesId);
    setShowConfirm(true);
    setSelectedActivitiesId(activitiesId);
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex  justify-center ">
          Error fetching tour packages: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className=" lg:pt-2 pt-20">
        <Header category="Dashboard" title="Activities" />
        <button
          className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
          onClick={() => setShowAddActivities(true)}
        >
          <Plus className="mr-2" size={18} />
          Add Activities
        </button>
      </div>

      <AddActivities
        showAddActivities={showAddActivities}
        setShowAddActivities={setShowAddActivities}
        setReloadTrigger={setReloadTrigger}
      />

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-3 border-b text-center">Activities</th>
              <th className="px-6 py-3 border-b text-center">Title</th>
              <th className="px-6 py-3 border-b text-center">Destination</th>
              <th className="px-6 py-3 border-b text-center">Price</th>
              <th className="px-6 py-3 border-b text-center">
                Duration (Days)
              </th>
              <th className="px-6 py-3 border-b text-center">Image</th>
              <th className="px-6 py-3 border-b text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((act, index) => (
              <tr
                key={act.activitiesId}
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="px-6 py-3 border-b text-center">{index + 1}</td>
                <td className="px-6 py-3 border-b text-center">
                  {act.activitiesTitle}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  {act.activitiesDestination}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  {act.activitiesPrice}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  {act.activitiesDuration}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  <img
                    src={`http://localhost:8086${act.activitiesImageUrl}`}
                    alt={act.activitiesImageUrl}
                    className="w-12 h-12 object-cover rounded-md mx-auto transition-all duration-300 transform hover:scale-110"
                  />
                </td>
                {/* Action Buttons */}
                <td className="px-6 py-3 border-b text-center">
                  <div className="flex justify-center gap-4">
                    {/* Edit Button */}
                    <button
                      onClick={() => {
                        setUpdateActivitiesId(act.activitiesId);
                        setUpdateFormData({
                          activities_title: act.activitiesTitle,
                          activities_description: act.activitiesDescription,
                          activities_price: act.activitiesPrice,
                          activities_duration: act.activitiesDuration,
                          activities_destination: act.activitiesDestination,
                          activities_image_url: act.activitiesImageUrl,
                          activities_itinerary: act.activitiesItinerary,
                          activities_titleDescription:
                            act.activitiesTitleDescription,
                        });
                        setShowEditActivities(true);
                      }}
                      className="text-blue-500 hover:text-blue-700 transition"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(act.activitiesId)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 size={18} />
                    </button>

                    {showConfirm && (
                      <Confirm
                        confirmId={selectedActivitiesId}
                        message="Are you sure you want to delete this activities?"
                        onConfirm={() => confirmDelete(selectedActivitiesId)}
                        onCancel={() => setShowConfirm(false)}
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EditActivities
        showEditActivities={showEditActivities}
        setShowEditActivities={setShowEditActivities}
        formData={updateFormData}
        activitiesId={updateActivitiesId}
        setFormData={setUpdateFormData}
        setReloadTrigger={setReloadTrigger}
      />
    </div>
  );
};

export default Activities;
