import assert from 'assert';
import { formatTime } from './utils';

describe('utils:formatTime', () => {
    it('should format minutes and seconds', () => {
        assert.strictEqual(formatTime(0), '0:00');
        assert.strictEqual(formatTime(9), '0:09');
        assert.strictEqual(formatTime(75), '1:15');
        assert.strictEqual(formatTime(3600), '60:00');
    });

    it('should round to the nearest second', () => {
        assert.strictEqual(formatTime(0.4), '0:00');
        assert.strictEqual(formatTime(30.5), '0:31');
        assert.strictEqual(formatTime(89.4), '1:29');
    });

    it('should carry rounded seconds over to the minutes', () => {
        assert.strictEqual(formatTime(59.4), '0:59');
        assert.strictEqual(formatTime(59.5), '1:00');
        assert.strictEqual(formatTime(119.7), '2:00');
        assert.strictEqual(formatTime(3599.9), '60:00');
    });
});
