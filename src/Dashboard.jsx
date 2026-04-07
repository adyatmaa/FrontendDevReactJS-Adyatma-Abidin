import { useEffect, useState } from "react";
import { Label } from "./components/ui/label";
import { Checkbox } from "./components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./components/ui/card";
import { getRecord } from "@/lib/api";
import { Badge } from "./components/ui/badge";
import { Link } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { CardLists } from "./components/CardLists";
import { Skeleton } from "./components/ui/skeleton";

export const Dashboard = () => {
  const [record, setRecord] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [rangeFilter, setRangeFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      setRecord(await getRecord());
    };

    fetchData();
    setIsLoading(false);
  }, []);

  const displayRecord = record.filter((item) => {
    const matchIsOpen = isOpen ? item.is_open === true : true;
    const matchRange =
      rangeFilter === "all" || rangeFilter === item.price_range;

    return matchIsOpen && matchRange;
  });

  const handleToggleFilter = () => {
    setIsOpen(!isOpen);
  };

  return (
    <section className="px-14 py-18 w-full">
      <div className="space-y-6">
        <Navbar />
        <h2 className="text-gray-600 font-medium text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo nisi
          vitae facere totam deleniti minima repellendus, numquam laboriosam
          consequatur sit rerum corrupti vero repellat, animi officia!
          Cupiditate vel voluptatum quas!
        </h2>
        <div className="flex flex-wrap items-center justify-between border-y p-4">
          <div className="flex gap-12 items-start md:items-center">
            <h1>Filter By:</h1>

            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-4">
              {/* Check Open */}
              <div className="flex gap-2 items-center">
                <Checkbox
                  id="open"
                  onClick={handleToggleFilter}
                  checked={isOpen}
                />
                <Label>Open now</Label>
              </div>

              {/* Price Filter */}
              <div>
                <Select value={rangeFilter} onValueChange={setRangeFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Price Range</SelectLabel>
                      <SelectItem value="all">All Price</SelectItem>
                      <SelectItem value="$">$</SelectItem>
                      <SelectItem value="$$">$$</SelectItem>
                      <SelectItem value="$$$">$$$</SelectItem>
                      <SelectItem value="$$$$">$$$$</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Cat Filter */}
              <div>
                <Select value={catFilter} onValueChange={setCatFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="all">All Category</SelectItem>
                      <SelectItem value="Aku">Aku</SelectItem>
                      <SelectItem value="Aku 2">Aku 2</SelectItem>
                      <SelectItem value="Aku 3">Aku 3</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Clear Filter */}
          <Button
            onClick={() => {
              setIsOpen(false);
              setRangeFilter("all");
              setCatFilter("all");
            }}
          >
            Clear all
          </Button>
        </div>

        {/* Restaurant Lists */}
        <div className="space-y-6">
          <h1 className="text-xl font-medium text-gray-600">All Restaurants</h1>

          {/* Card Lists */}
          {isLoading ? (
            <div className="justify-center">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="aspect-video w-full" />
            </div>
          ) : (
            <CardLists record={displayRecord} />
          )}
        </div>
      </div>
    </section>
  );
};
