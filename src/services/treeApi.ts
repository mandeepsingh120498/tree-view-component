import type { TreeNode } from "../components/TreeView/types";

const wait = (ms: number): Promise<void> =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

const buildLazyChildren = (parentId: string): TreeNode[] => {
	const base = `${parentId}-${Date.now()}`;

	return [
		{
			id: `${base}-folder`,
			label: "Lazy Folder",
			parentId,
			children: [],
			hasLoaded: false,
			isExpanded: false,
			isLoading: false,
		},
		{
			id: `${base}-file-a`,
			label: "Lazy File A.txt",
			parentId,
			hasLoaded: true,
			isExpanded: false,
			isLoading: false,
		},
		{
			id: `${base}-file-b`,
			label: "Lazy File B.txt",
			parentId,
			hasLoaded: true,
			isExpanded: false,
			isLoading: false,
		},
	];
};

export const fetchChildrenByParentId = async (
	parentId: string
): Promise<TreeNode[]> => {
	await wait(1000);
	return buildLazyChildren(parentId);
};
