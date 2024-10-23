import React from "react";
import tw, { styled } from "twin.macro";

interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

interface PageButtonProps {
	active: boolean;
}

const PaginationContainer = styled.div`
	${tw`flex space-x-2`}
`;

const PageButton = styled.button<PageButtonProps>`
	${tw`h-10 w-10 flex items-center justify-center rounded-lg text-sm font-medium`}
	${({ active }) => (active ? tw`bg-primary text-white` : tw`text-gray-200 hover:bg-primary-hover`)}
`;

const EllipsisSpan = styled.span`
	${tw`h-10 w-10 flex items-center justify-center text-gray-200`}
`;

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
	const renderPageButtons = (): React.ReactNode[] => {
		const buttons: React.ReactNode[] = [];

		buttons.push(
			<PageButton key={1} active={currentPage === 1} onClick={() => onPageChange(1)}>
				1
			</PageButton>
		);

		if (currentPage > 3) {
			buttons.push(<EllipsisSpan key="ellipsis-start">...</EllipsisSpan>);
		}

		for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
			buttons.push(
				<PageButton key={i} active={currentPage === i} onClick={() => onPageChange(i)}>
					{i}
				</PageButton>
			);
		}

		if (currentPage < totalPages - 2) {
			buttons.push(<EllipsisSpan key="ellipsis-end">...</EllipsisSpan>);
		}

		if (totalPages > 1) {
			buttons.push(
				<PageButton
					key={totalPages}
					active={currentPage === totalPages}
					onClick={() => onPageChange(totalPages)}
				>
					{totalPages}
				</PageButton>
			);
		}

		return buttons;
	};

	return <PaginationContainer>{renderPageButtons()}</PaginationContainer>;
};
