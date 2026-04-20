import React, { useState } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import { geoApiOptions, URL } from "../../api";

export const Search = ({ onSearchChange }) => {
  const [search, setSearch] = useState(null);

  const handleOnChange = (searchData) => {
    setSearch(searchData);
    onSearchChange(searchData);
  };

  const loadOptions = async (inputValue) => {
    if (!inputValue) return { options: [] };

    try {
      const response = await fetch(
        `${URL}/cities?namePrefix=${inputValue}&limit=10&types=CITY&sort=-population`,
        geoApiOptions
      );
      const data = await response.json();

      const filterdData = data.data
        .filter((city) => city.population && city.population > 100000)
        .map((city) => ({
          value: `${city.latitude} ${city.longitude}`,
          label: `${city.name}, ${city.countryCode}`,
        }));

      return {
        options: filterdData,
        hasMore: false,
      };
    } catch (error) {
      console.error(error);
      return { options: [] };
    }
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "rgba(28, 27, 27, 0.4)",
      borderRadius: "10px",
      border: "none",
      backdropFilter: "blur(10px)",
      boxShadow: "inset 0 0 10px rgba(255, 255, 255, 0.133)",
      cursor: "text",
      padding: "8px 12px",
      margin: "0 5px 40px 5px",
    }),
    input: (provided) => ({
      ...provided,
      color: "white",
      caretColor: "white",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "rgba(255,255,255,0.7)",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "white",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "rgba(28, 27, 27, 0.9)",
      backdropFilter: "blur(10px)",
      borderRadius: "8px",
      marginTop: 4,
    }),
    option: (provided, state) => ({
      ...provided,
      color: "white",
      backgroundColor: state.isFocused
        ? "rgba(0,191,255,0.3)"
        : "transparent",
      cursor: "pointer",
    }),
  };

  return (
    <AsyncPaginate
      placeholder="Search for a city..."
      debounceTimeout={600}
      value={search}
      onChange={handleOnChange}
      loadOptions={loadOptions}
      styles={customStyles}
    />
  );
};