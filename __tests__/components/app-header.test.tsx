import renderer, { act } from 'react-test-renderer';

import AppHeader from '../../components/app-header';

describe('<AppHeader />', () => {
	it('should be render', async () => {
		let tree!: renderer.ReactTestRenderer;

		await act(async () => {
			tree = renderer.create(<AppHeader />);
		});

		expect(tree.toJSON()).toMatchSnapshot();
	});
});
