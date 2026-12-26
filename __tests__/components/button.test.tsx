import React from 'react';
import renderer, { act } from 'react-test-renderer';

import Button, { ButtonProps } from '../../components/button';

async function render(element: React.ReactElement) {
	let tree!: renderer.ReactTestRenderer;

	await act(async () => {
		tree = renderer.create(element);
	});

	return tree;
}

describe('<Button />', () => {
	let defaultProps: ButtonProps;

	beforeAll(() => {
		defaultProps = {
			title: 'Button',
		};
	});

	it('should be render', async () => {
		const tree = await render(<Button {...defaultProps} />);

		expect(tree.toJSON()).toMatchSnapshot();
	});

	it('should be render with icon', async () => {
		const tree = await render(<Button {...defaultProps} icon='icon' />);

		expect(tree.toJSON()).toMatchSnapshot();
	});

	it('should pressable', async () => {
		let pressed = false;

		function handlePress() {
			pressed = true;
		}

		const tree = await render(
			<Button {...defaultProps} onPress={handlePress} />,
		);

		await act(async () => {
			tree.root.props.onPress();
		});

		expect(pressed).toBeTruthy();
	});
});
