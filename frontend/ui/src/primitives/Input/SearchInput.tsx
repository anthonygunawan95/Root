import React, { useState, useEffect, useRef } from "react";
import { Input, InputProps } from "./Input";

interface SearchInputProps extends Omit<InputProps, "onSearch"> {
	onSearch: (value: string) => void;
	debounceTime?: number;
}

export const SearchInput: React.FC<SearchInputProps> = ({ onSearch, debounceTime = 300, ...inputProps }) => {
	const debounceTimer = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (debounceTimer.current) {
				clearTimeout(debounceTimer.current);
			}
		};
	}, []);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		// setSearchTerm(value);
		inputProps.onChange?.(e);

		if (debounceTimer.current) {
			clearTimeout(debounceTimer.current);
		}

		debounceTimer.current = setTimeout(() => {
			onSearch(value);
		}, debounceTime);
	};

	return (
		<Input
			{...inputProps}
			type="text"
			value={inputProps.value}
			onChange={handleInputChange}
			icon="search"
			color="default"
		/>
	);
};
