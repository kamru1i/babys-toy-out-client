import { useEffect, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import CategoryCard from "./CategoryCard";
import AOS from "aos";
import "aos/dist/aos.css";
import { ClipLoader } from "react-spinners";
import { API_BASE_URL } from "../../../config/api";

const CATEGORIES = [
  "Lego City",
  "Lego Star War",
  "Lego Architecture",
  "Lego Car",
];

const Category = () => {
  const [allToys, setAllToys] = useState([]);
  const [categoryName, setCategoryName] = useState(CATEGORIES[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `${API_BASE_URL}/categoryFiltered?category=${encodeURIComponent(
        categoryName
      )}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load category toys");
        }
        return res.json();
      })
      .then((data) => {
        setAllToys(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setAllToys([]);
          setError("Could not load toys for this category right now.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [categoryName]);

  const renderPanelContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-12">
          <ClipLoader color="#F79837" size={50} />
        </div>
      );
    }

    if (error) {
      return <p className="text-red-600 text-lg py-10">{error}</p>;
    }

    if (allToys.length === 0) {
      return (
        <p className="text-gray-500 text-lg py-10">
          No toys found in this category.
        </p>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {allToys.map((toy) => (
          <CategoryCard key={toy._id} toy={toy} />
        ))}
      </div>
    );
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="3000"
      className="mt-36 mb-16 px-7 lg:px-16"
    >
      <div className="space-y-6 mb-16">
        <h2 className="text-3xl lg:text-5xl font-bold text-center">
          Shop by <span className="text-[#F79837]">Category</span>
        </h2>
        <p className="text-center text-xl">
          The customized category base shop is for you to ensure good user
          experience.
        </p>
      </div>
      <Tabs
        className="text-center"
        selectedIndex={CATEGORIES.indexOf(categoryName)}
        onSelect={(index) => {
          setLoading(true);
          setError("");
          setCategoryName(CATEGORIES[index]);
        }}
      >
        <TabList>
          {CATEGORIES.map((category) => (
            <Tab key={category}>
              <span className="text-lg font-medium">{category}</span>
            </Tab>
          ))}
        </TabList>

        {CATEGORIES.map((category) => (
          <TabPanel key={category}>{renderPanelContent()}</TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

export default Category;
