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
import { Card, CardContent, CardFooter } from "./components/ui/card";
import { getRecord } from "@/lib/api";
import { Badge } from "./components/ui/badge";
import { Link } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { CardLists } from "./components/CardLists";

const data = [1, 2, 3, 4, 5, 6, 7, 8];

export const Dashboard = () => {
  const [record, setRecord] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setRecord(await getRecord());
    };

    fetchData();
  }, []);

  const displayRecord = isOpen
    ? record.filter((item) => item.is_open === true)
    : record;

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
                <Checkbox id="open" onClick={handleToggleFilter} />
                <Label>Open now</Label>
              </div>

              {/* Place Sorting */}
              <div>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Price Range</SelectLabel>
                      <SelectItem value="1">$</SelectItem>
                      <SelectItem value="2">$$</SelectItem>
                      <SelectItem value="3">$$$</SelectItem>
                      <SelectItem value="4">$$$$</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Cat Sorting */}
              <div>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Aku">Aku</SelectItem>
                      <SelectItem value="Aku 2">Aku 2</SelectItem>
                      <SelectItem value="Aku 3">Aku 3</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div>
            <Button>Clear all</Button>
          </div>
        </div>

        {/* Restaurant Lists */}
        <div className="space-y-6">
          <h1 className="text-xl font-medium text-gray-600">All Restaurants</h1>

          {/* Card Lists */}
          <CardLists record={displayRecord} />
        </div>
      </div>
    </section>
  );
};
